// node prueba.mjs: revisa qué vence hoy y cómo se escribe el aviso.
import assert from 'node:assert/strict';
import { hoyEn, vencenHoy, mensaje } from './logica.mjs';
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
console.log('Todo bien: 11 pruebas.');
