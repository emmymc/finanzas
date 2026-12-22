// Corre una vez al día (ver .github/workflows/avisos.yml). Lee los pagos de cada persona que activó
// las notificaciones y le manda un aviso a cada dispositivo si algo vence hoy.
// No escribe nombres ni montos en el registro: este repositorio puede ser público.
import admin from 'firebase-admin';
import webpush from 'web-push';
import { hoyEn, vencenHoy, mensaje, alertasPresupuesto, mensajePresupuesto, periodoDe } from './logica.mjs';

const { FIREBASE_SERVICE_ACCOUNT: SA, VAPID_PRIVATE_KEY: PRIV, VAPID_PUBLIC_KEY: PUB } = process.env;
if (!SA || !PRIV || !PUB) {
  console.log('Faltan los secretos FIREBASE_SERVICE_ACCOUNT y VAPID_PRIVATE_KEY en GitHub. No se manda nada.');
  process.exit(0);
}
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(SA)) });
const db = admin.firestore();
webpush.setVapidDetails('https://emmymc.github.io/finanzas/', PUB, PRIV);

const subs = await db.collectionGroup('push').get();
const porBase = new Map();
for (const d of subs.docs) {
  const base = d.ref.parent.parent; if (!base) continue;
  if (!porBase.has(base.path)) porBase.set(base.path, { base, subs: [] });
  porBase.get(base.path).subs.push(d);
}
let enviados = 0, quitados = 0, fallos = 0;
for (const { base, subs } of porBase.values()) {
  const [pagosS, cuentasS, presS, catsS] = await Promise.all([base.collection('pagos').get(), base.collection('cuentas').get(), base.collection('presupuestos').get(), base.collection('cats').get()]);
  const pagos = pagosS.docs.map(d => ({ id: d.id, ...d.data() })), cuentas = cuentasS.docs.map(d => ({ id: d.id, ...d.data() }));
  const presupuestos = presS.docs.map(d => ({ id: d.id, ...d.data() })).filter(l => (+l.monto || 0) > 0), cats = catsS.docs.map(d => ({ id: d.id, ...d.data() }));
  /* gastos desde el inicio del período más antiguo que se revisa (con un día de margen por las zonas horarias) */
  let movsPres = [];
  if (presupuestos.length) {
    const ref = hoyEn(subs[0].data().tz), d0 = new Date(Date.UTC(+ref.slice(0, 4), +ref.slice(5, 7) - 1, +ref.slice(8, 10) - 1)).toISOString().slice(0, 10);
    const desde = presupuestos.map(l => periodoDe(l.frecuencia || 'mensual', d0).ini).sort()[0];
    movsPres = (await base.collection('movs').where('fecha', '>=', desde).get()).docs.map(d => ({ id: d.id, ...d.data() }));
  }
  const pagado = {};
  for (const p of pagos.filter(p => p.tipo !== 'recurrente' && p.vence && !p.saldado)) {
    const ms = await base.collection('movs').where('pago', '==', p.id).get();
    pagado[p.id] = ms.docs.reduce((a, d) => { const m = d.data(); return a + (m.monedaOrig && m.monedaOrig === (p.moneda || 'DOP') ? +m.montoOrig || 0 : +m.monto || 0); }, 0);
  }
  for (const s of subs) {
    const x = s.data(), hoy = hoyEn(x.tz);
    if (!x.endpoint || !x.keys) continue;
    const msgs = [];
    if (x.pagos !== false) { const items = vencenHoy({ pagos, cuentas, pagado }, hoy); if (items.length) msgs.push(mensaje(items, x.lang, hoy)); }
    const alertas = x.pres !== false ? alertasPresupuesto({ presupuestos, movs: movsPres, cuentas, cats }, hoy, x.avisados || {}) : [];
    alertas.forEach(a => msgs.push(mensajePresupuesto(a, x.lang)));
    if (!msgs.length) continue;
    let ok = true;
    for (const m of msgs) {
      try {
        await webpush.sendNotification({ endpoint: x.endpoint, keys: x.keys }, JSON.stringify(m), { TTL: 12 * 3600 });
        enviados++;
      } catch (e) {
        ok = false;
        if (e.statusCode === 404 || e.statusCode === 410) { await s.ref.delete(); quitados++; break; }
        fallos++; console.log('No se pudo enviar a un dispositivo (código ' + (e.statusCode || '?') + ').');
      }
    }
    /* recordar qué presupuestos ya se avisaron en este período, para no repetir */
    if (ok && alertas.length) await s.ref.set({ avisados: { ...(x.avisados || {}), ...Object.fromEntries(alertas.map(a => [a.id, { clave: a.clave, nivel: a.nivel }])) } }, { merge: true });
  }
}
console.log(`Dispositivos suscritos: ${subs.size}. Avisos enviados: ${enviados}. Suscripciones vencidas quitadas: ${quitados}. Fallos: ${fallos}.`);
if (fallos && !enviados) process.exit(1);
