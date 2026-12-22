// Qué vence hoy y cómo se dice. Sin red ni Firebase, para poder probarlo solo.
const SIM = { DOP: 'RD$', USD: 'US$' };
export const fmt = (n, cur) => (SIM[cur] || 'RD$') + (Math.round((+n || 0) * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Fecha de hoy (AAAA-MM-DD) en la zona horaria del dispositivo. */
export function hoyEn(tz, ahora = new Date()) {
  try { return new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'America/Santo_Domingo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(ahora); }
  catch (e) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santo_Domingo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(ahora); }
}

/** Lo que vence hoy: pagos recurrentes, pagos únicos pendientes y tarjetas con deuda. Igual que en la app. */
export function vencenHoy({ pagos = [], cuentas = [], pagado = {} }, hoy) {
  const [y, m, d] = hoy.split('-').map(Number);
  const ultimo = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const out = [];
  for (const p of pagos) {
    const cur = p.moneda || 'DOP';
    if (p.tipo === 'recurrente') {
      if (p.proximo === hoy) out.push({ nombre: p.nombre || '', monto: +p.monto || 0, moneda: cur });
    } else if (p.vence === hoy && !p.saldado) {
      const pend = Math.max(0, (+p.monto || 0) - (pagado[p.id] || 0));
      if (pend > 0.004) out.push({ nombre: p.nombre || '', monto: pend, moneda: cur });
    }
  }
  for (const c of cuentas) {
    if (c.tipo !== 'tarjeta' || !c.diaPago || !((+c.balance || 0) > 0)) continue;
    if (Math.min(+c.diaPago, ultimo) !== d || c.pagoHecho === hoy) continue;
    out.push({ nombre: c.nombre || '', monto: +c.balance, moneda: c.moneda || 'DOP', tarjeta: true });
  }
  return out;
}

const lista = (ns, y) => ns.length < 2 ? ns.join('') : ns.slice(0, -1).join(', ') + ' ' + y + ' ' + ns[ns.length - 1];

/** Título y texto del aviso, en el idioma del dispositivo. */
export function mensaje(items, lang, hoy) {
  const en = lang === 'en';
  if (items.length === 1) {
    const x = items[0];
    return {
      title: en ? (x.tarjeta ? 'Your ' + x.nombre + ' payment is due today' : x.nombre + ' is due today') : (x.tarjeta ? 'Hoy vence el pago de ' + x.nombre : 'Hoy vence ' + x.nombre),
      body: fmt(x.monto, x.moneda) + (en ? ' · Tap to record the payment.' : ' · Toca para registrar el pago.'),
      url: './#pagar', tag: 'pagos-' + hoy
    };
  }
  const ns = items.map(x => x.nombre);
  return {
    title: en ? items.length + ' payments due today' : 'Hoy vencen ' + items.length + ' pagos',
    body: (ns.length > 4 ? ns.slice(0, 4).join(', ') + (en ? ' and ' + (ns.length - 4) + ' more' : ' y ' + (ns.length - 4) + ' más') : lista(ns, en ? 'and' : 'y')) + '.',
    url: './#pagar', tag: 'pagos-' + hoy
  };
}

// ---------- presupuestos: mismo cálculo que la app ----------
const pad = n => String(n).padStart(2, '0');
const isoUTC = d => d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
const MESES = { es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };

/** Período (mensual, quincenal o semanal) que contiene la fecha AAAA-MM-DD. */
export function periodoDe(frec, f) {
  const [y, m, d] = f.split('-').map(Number), ult = new Date(Date.UTC(y, m, 0)).getUTCDate();
  if (frec === 'semanal') {
    const x = new Date(Date.UTC(y, m - 1, d)), l = new Date(x); l.setUTCDate(d - ((x.getUTCDay() + 6) % 7));
    const s = new Date(l); s.setUTCDate(l.getUTCDate() + 6);
    return { frec, clave: isoUTC(l), ini: isoUTC(l), fin: isoUTC(s) };
  }
  if (frec === 'quincenal') { const q1 = d <= 15; return { frec, clave: y + '-' + pad(m) + '-Q' + (q1 ? 1 : 2), ini: y + '-' + pad(m) + '-' + (q1 ? '01' : '16'), fin: y + '-' + pad(m) + '-' + (q1 ? '15' : pad(ult)) }; }
  return { frec: 'mensual', clave: y + '-' + pad(m), ini: y + '-' + pad(m) + '-01', fin: y + '-' + pad(m) + '-' + pad(ult) };
}

/** Límites que llegaron al 80% o se pasaron y aún no se avisaron en este período. */
export function alertasPresupuesto({ presupuestos = [], movs = [], cuentas = [], cats = [] }, hoy, avisados = {}) {
  const cta = Object.fromEntries(cuentas.map(c => [c.id, c])), cat = Object.fromEntries(cats.map(c => [c.id, c]));
  const monedaMov = m => cta[m.cuenta]?.moneda || cta[m.cuentaDestino]?.moneda || 'DOP';
  const out = [];
  for (const l of presupuestos) {
    const lim = +l.monto || 0; if (lim <= 0) continue;
    const cur = l.moneda || 'DOP', p = periodoDe(l.frecuencia || 'mensual', hoy);
    const g = movs.filter(m => m.tipo === 'gasto' && m.fecha && m.fecha >= p.ini && m.fecha <= p.fin && monedaMov(m) === cur && (l.tipo === 'total' || m.cat === l.cat))
      .reduce((a, m) => a + (+m.monto || 0), 0);
    const pct = g / lim * 100, nivel = pct >= 100 ? 100 : pct >= 80 ? 80 : 0;
    if (!nivel) continue;
    const ya = avisados[l.id];
    if (ya && ya.clave === p.clave && ya.nivel >= nivel) continue;
    const nombre = l.tipo === 'total' ? null : (cat[l.cat]?.nombre || null);
    if (l.tipo !== 'total' && !nombre) continue;
    out.push({ id: l.id, clave: p.clave, nivel, pct: Math.floor(pct), gastado: Math.round(g * 100) / 100, limite: lim, moneda: cur, nombre, frec: p.frec, mes: +hoy.slice(5, 7) - 1 });
  }
  return out;
}

/** Texto del aviso de presupuesto. */
export function mensajePresupuesto(a, lang) {
  const en = lang === 'en', quien = a.nombre || (en ? 'your total limit' : 'tu límite total');
  const per = a.frec === 'mensual' ? (en ? MESES.en[a.mes] : 'de ' + MESES.es[a.mes]) : a.frec === 'quincenal' ? (en ? 'this half-month' : 'de esta quincena') : (en ? 'this week' : 'de esta semana');
  if (a.nivel === 100) {
    const sobra = Math.round((a.gastado - a.limite) * 100) / 100;
    if (sobra < 0.005) return { title: en ? 'You reached the limit for ' + quien : 'Llegaste al límite de ' + quien, body: en ? fmt(a.limite, a.moneda) + ' spent ' + (a.frec === 'mensual' ? 'in ' + per : per) + '.' : 'Gastaste ' + fmt(a.limite, a.moneda) + ' ' + per + '.', url: './#presupuesto', tag: 'pres-' + a.id };
    return { title: en ? 'You went over on ' + quien : 'Te pasaste en ' + quien, body: en ? fmt(sobra, a.moneda) + ' over the limit for ' + per + '.' : fmt(sobra, a.moneda) + ' por encima del límite ' + per + '.', url: './#presupuesto', tag: 'pres-' + a.id };
  }
  const queda = Math.round((a.limite - a.gastado) * 100) / 100;
  return { title: en ? "You've used " + a.pct + '% of ' + quien : 'Llevas ' + a.pct + '% de ' + quien, body: en ? fmt(queda, a.moneda) + ' left for the rest of ' + per + '.' : 'Te quedan ' + fmt(queda, a.moneda) + ' para el resto ' + per + '.', url: './#presupuesto', tag: 'pres-' + a.id };
}
