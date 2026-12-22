// node prueba.mjs: revisa qué vence hoy y cómo se escribe el aviso.
import assert from 'node:assert/strict';
import { hoyEn, vencenHoy, mensaje, periodoDe, alertasPresupuesto, mensajePresupuesto } from './logica.mjs';
const hoy = '2026-12-24';
const pagos = [
  { id: 'a', tipo: 'recurrente', nombre: 'Claude Pro', monto: 20, moneda: 'USD', proximo: hoy },
  { id: 'b', tipo: 'recurrente', nombre: 'Internet', monto: 2000, proximo: '2026-12-28' },
  { id: 'c', tipo: 'unico', nombre: 'Seguro', monto: 4000, vence: hoy },
  { id: 'd', tipo: 'unico', nombre: 'Pagado', monto: 100, vence: hoy, saldado: true },
  { id: 'e', tipo: 'unico', nombre: 'Abonado completo', monto: 100, vence: hoy }
];
const cuentas = [
  { tipo: 'tarjeta', nombre: 'Visa Gold', balance: 12000, diaPago: 24, moneda: 'DOP' },
  { tipo: 'tarjeta', nombre: 'Sin deuda', balance: 0, diaPago: 24 },
  { tipo: 'tarjeta', nombre: 'Ya pagada', balance: 500, diaPago: 24, pagoHecho: hoy },
  { tipo: 'tarjeta', nombre: 'Día 31', balance: 500, diaPago: 31 },
  { tipo: 'banco', nombre: 'Ahorros', balance: 9000 }
];
const it = vencenHoy({ pagos, cuentas, pagado: { c: 1000, e: 100 } }, hoy);
assert.deepEqual(it.map(x => x.nombre), ['Claude Pro', 'Seguro', 'Visa Gold']);
assert.equal(it[1].monto, 3000);
// el día 31 en un mes de 30 días vence el 30
assert.deepEqual(vencenHoy({ cuentas: [{ tipo: 'tarjeta', nombre: 'X', balance: 1, diaPago: 31 }] }, '2026-11-30').length, 1);
assert.equal(mensaje([it[0]], 'es', hoy).title, 'Hoy vence Claude Pro');
assert.equal(mensaje([it[0]], 'es', hoy).body, 'US$20.00 · Toca para registrar el pago.');
assert.equal(mensaje([it[2]], 'en', hoy).title, 'Your Visa Gold payment is due today');
assert.equal(mensaje(it, 'es', hoy).title, 'Hoy vencen 3 pagos');
assert.equal(mensaje(it, 'es', hoy).body, 'Claude Pro, Seguro y Visa Gold.');
assert.equal(mensaje(it, 'en', hoy).body, 'Claude Pro, Seguro and Visa Gold.');
assert.equal(hoyEn('America/Santo_Domingo', new Date('2026-12-25T03:00:00Z')), '2026-12-24');
assert.equal(hoyEn('Zona/Inventada', new Date('2026-12-25T03:00:00Z')), '2026-12-24');
// presupuestos
assert.deepEqual(periodoDe('mensual', '2026-12-22'), { frec: 'mensual', clave: '2026-12', ini: '2026-12-01', fin: '2026-12-31' });
assert.deepEqual(periodoDe('quincenal', '2026-12-22'), { frec: 'quincenal', clave: '2026-12-Q2', ini: '2026-12-16', fin: '2026-12-31' });
assert.equal(periodoDe('semanal', '2026-12-22').ini, '2026-12-21');
assert.equal(periodoDe('semanal', '2026-12-27').fin, '2026-12-27');
const datos = {
  cuentas: [{ id: 'c1', moneda: 'DOP' }, { id: 'c2', moneda: 'USD' }],
  cats: [{ id: 'k1', nombre: 'Comida fuera' }, { id: 'k2', nombre: 'Salidas' }, { id: 'k3', nombre: 'Súper' }],
  presupuestos: [
    { id: 'l1', tipo: 'categoria', cat: 'k1', monto: 5000, moneda: 'DOP', frecuencia: 'mensual' },
    { id: 'l2', tipo: 'categoria', cat: 'k2', monto: 5000, moneda: 'DOP', frecuencia: 'mensual' },
    { id: 'l3', tipo: 'categoria', cat: 'k3', monto: 10000, moneda: 'DOP', frecuencia: 'mensual' },
    { id: 'l4', tipo: 'categoria', cat: 'k1', monto: 100, moneda: 'USD', frecuencia: 'mensual' }
  ],
  movs: [
    { tipo: 'gasto', monto: 4100, fecha: '2026-12-10', cuenta: 'c1', cat: 'k1' },
    { tipo: 'gasto', monto: 900, fecha: '2026-11-30', cuenta: 'c1', cat: 'k1' },
    { tipo: 'gasto', monto: 5600, fecha: '2026-12-20', cuenta: 'c1', cat: 'k2' },
    { tipo: 'gasto', monto: 3000, fecha: '2026-12-05', cuenta: 'c1', cat: 'k3' },
    { tipo: 'transferencia', monto: 9000, fecha: '2026-12-05', cuenta: 'c1', cat: 'k3' },
    { tipo: 'gasto', monto: 50, fecha: '2026-12-05', cuenta: 'c2', cat: 'k1' }
  ]
};
const al = alertasPresupuesto(datos, '2026-12-22');
assert.deepEqual(al.map(a => [a.id, a.nivel, a.pct]), [['l1', 80, 82], ['l2', 100, 112]]);
assert.equal(alertasPresupuesto(datos, '2026-12-22', { l1: { clave: '2026-12', nivel: 80 }, l2: { clave: '2026-12', nivel: 100 } }).length, 0);
assert.equal(alertasPresupuesto(datos, '2026-12-22', { l1: { clave: '2026-11', nivel: 100 } }).length, 2, 'un mes nuevo vuelve a avisar');
assert.deepEqual(alertasPresupuesto(datos, '2026-12-22', { l1: { clave: '2026-12', nivel: 80 } }).map(a => a.id), ['l2']);
assert.deepEqual(mensajePresupuesto(al[0], 'es'), { title: 'Llevas 82% de Comida fuera', body: 'Te quedan RD$900.00 para el resto de diciembre.', url: './#presupuesto', tag: 'pres-l1' });
assert.equal(mensajePresupuesto(al[1], 'es').title, 'Te pasaste en Salidas');
assert.equal(mensajePresupuesto(al[1], 'es').body, 'RD$600.00 por encima del límite de diciembre.');
assert.equal(mensajePresupuesto(al[1], 'en').body, 'RD$600.00 over the limit for December.');
assert.equal(mensajePresupuesto({ ...al[0], nombre: null }, 'es').title, 'Llevas 82% de tu límite total');
console.log('Todo bien: 24 pruebas.');
