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
