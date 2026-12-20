# Finanzas · emmymc — Especificación para desarrollar la app

Este documento acompaña al artifact **Finanzas** (prototipo funcional en una sola página: `index.html`). El prototipo es la referencia visual y de comportamiento: todo lo que se describe aquí se puede ver y probar ahí. Cuando haya duda, el código de `index.html` manda.

- **Usuaria y producto:** Emmy Marrero Ceballo (emmymc), diseñadora freelance en República Dominicana. App de finanzas personales, todo en español.
- **Plataforma actual:** artifact de Claude con base de datos por usuario, archivos y descargas. El acceso lo da la cuenta de Claude.
- **Objetivo:** convertirla en app (web + iOS/Android) con cuentas propias, manteniendo pantallas, reglas y estilo.

---

## 1. Principios

1. Todo en español (República Dominicana). Fechas siempre **DD/MM/AA**. Montos con coma de miles y punto decimal: `RD$12,345.67`, `US$20.00`.
2. **Nada se registra solo:** los pagos recurrentes recuerdan, pero el gasto se crea solo cuando la usuaria confirma.
3. **Botones visibles:** las acciones frecuentes (Pagar, Saltar, Registrar en una cuenta) van en la lista, no escondidas dentro de detalles.
4. **Al guardar, volver a donde estaba:** formularios regresan a la pantalla de origen.
5. **Probar antes de publicar.** Preguntar antes de ejecutar si algo no está claro. No agregar funciones no pedidas.

---

## 2. Navegación y pantallas

Barra superior flotante (vidrio, píldora). En pantallas angostas (<1180px) se colapsa a menú desplegable. En la barra no hay botón Inicio: se llega a Inicio tocando el logo (el menú desplegable del celular sí lo conserva). A la derecha: apariencia (Auto/Claro/Oscuro), ojo para ocultar montos, avatar (lleva a Configuración) y botón **+ Registrar**.

| Ruta (hash) | Pantalla | Notas |
|---|---|---|
| `#inicio` | Inicio | Saludo con nombre, avisos, cifras del mes por moneda |
| `#cuentas` | Mis cuentas | Cuentas bancarias y tarjetas; botones fijos abajo: Nueva cuenta / Nueva tarjeta |
| `#agregar-cuenta`, `#agregar-tarjeta` | Agregar cuenta | Dos pestañas (banco / tarjeta); abre en la pestaña del botón usado |
| `#editar-cuenta` | Editar cuenta o tarjeta | Incluye Eliminar |
| `#movimiento` | Registrar movimiento | Gasto / Ingreso / Transferencia |
| `#editar-movimiento` | Editar movimiento | Se llega desde el detalle |
| `#historial` | Historial | Pestañas Todos / Gastos / Ingresos / Transferencias; filtros Mes, Categoría, Cuenta; agrupado por mes; descarga Excel/PDF por mes |
| `#categorias` | Categorías | Pestañas Gastos / Ingresos; crear, renombrar, borrar |
| `#cobrar` | Cuentas por cobrar | Pestañas Pendientes / Cobradas |
| `#nuevo-cobro`, `#editar-cobro` | Cuenta por cobrar | Detalle con pagos recibidos |
| `#cobro-pago` | Registrar pago recibido | |
| `#pagar` | Pagos pendientes | Pestañas Recurrentes / Únicos; recurrentes agrupados Atrasados / Esta semana / Al día |
| `#nuevo-pago`, `#editar-pago` | Pago pendiente | |
| `#presupuesto` | Presupuesto | En la barra entre "Por pagar" e "Historial". Pestañas **Gastos** (límites agrupados Mensual / Quincenal / Semanal, con el rango del período) y **Ahorro** (metas En curso / Cumplidas) |
| `#limite` | Detalle del límite | Porcentaje, barra, gastado/queda, días que faltan y los gastos del período que lo componen; **Editar** y **Eliminar** |
| `#nuevo-limite`, `#editar-limite` | Límite de gasto | Por categoría o Total del período; monto, moneda, frecuencia |
| `#meta` | Detalle de la meta | Ahorrado, progreso, aporte sugerido, datos y lista de aportes; **Aportar**, **Editar** y **Eliminar** |
| `#nueva-meta`, `#editar-meta` | Meta de ahorro | Con monto y fecha, o aporte fijo |
| `#config` | Configuración | Perfil, Preferencias, Seguridad, Tus datos, Diseño de la app |
| `#auth-*`, `#legal-*` | Pantallas de acceso y legales | **Prototipo** en el artifact; ver sección 8 |

Ventanas emergentes (en celular salen desde abajo):
- **Detalle de movimiento:** al tocar un movimiento en el Historial. Muestra tipo, monto grande, descripción completa con saltos de línea, fecha larga + DD/MM/AA, cuenta (o Desde/Hacia), categoría, cargo original en US$ y tasa, pago pendiente o cuenta por cobrar vinculada, fecha/hora de registro, factura. Botones **Editar** y **Cerrar** (si es pago de cuenta por cobrar: "Abrir cuenta por cobrar").
- **Pagar:** desde la lista de pagos o el aviso de Inicio. Cuenta, monto(s), fecha; botones **Registrar pago** y **Ya estaba pagado**.
- **Pagar tarjeta:** botón visible en cada tarjeta de Mis cuentas y en su aviso de pago en Inicio. Monto (vacío), "Lo pagas desde" (cuentas bancarias) y fecha (hoy). Si las monedas son distintas pide también "Monto que llega a {tarjeta}". No pregunta ni muestra pago mínimo, saldo al corte ni tasa.
- **Aportar:** desde la lista de metas, su detalle o el aviso de Inicio. Monto (sugerido o fijo, editable), "Desde" (cuentas bancarias menos la de ahorro; por defecto la de origen habitual), "Monto que llega" si cambian de moneda, y fecha.
- **Pasar a ahorro:** la misma ventanita, abierta desde el aviso de sobrante, con el monto sobrante puesto y un selector de meta.
- **Visor de factura:** imagen grande; PDF abre aparte.
- **Confirmaciones:** borrar, saltar, etc. Saltar no pide confirmación pero da **Deshacer** por 6 s.

---

## 3. Modelo de datos

Todo vive bajo el usuario: `users/{uid}/finanzas` (documento de perfil) y sus subcolecciones. Ids generados en cliente. Fechas como texto ISO `AAAA-MM-DD`. Montos como número con 2 decimales.

### 3.1 Perfil — documento `finanzas`
| Campo | Tipo | Notas |
|---|---|---|
| `sembrado` | bool | Ya se crearon las categorías iniciales |
| `nombre` | texto | Para el saludo. Vacío → sin nombre |
| `foto` | `{id, tipo}` | Archivo subido (recortado cuadrado, 512 px, JPEG) |
| `moneda` | `'DOP'`/`'USD'` | Moneda principal (default DOP) |
| `avisoDias` | número | 3, 5, 7 (default), 10 o 15 |
| `correoRec` | texto | Correo de recuperación (app real: verificar) |
| `seguridad` | `{dosPasos, bloqueo}` | bools |
| `sobrantesDescartados` | lista de textos | Avisos de sobrante ya atendidos ("Ahora no" o pasados a ahorro). Clave del período: mensual `AAAA-MM`, quincenal `AAAA-MM-Q1`/`AAAA-MM-Q2`, semanal `AAAA-MM-DD` (el lunes). Los límites en US$ llevan `-USD` al final. Se guardan los últimos 60 |

"Ocultar montos" y "Apariencia" se guardan **por dispositivo**, no en la nube.

### 3.2 `cuentas`
| Campo | Tipo | Notas |
|---|---|---|
| `tipo` | `'banco'`/`'tarjeta'` | |
| `nombre`, `banco` | texto | Banco: Banco Popular Dominicano, Banco BHD, Banreservas, Banco Caribe (lista cerrada; un valor viejo fuera de la lista se conserva) |
| `moneda` | `'DOP'`/`'USD'` | |
| `balance` | número | **Banco:** saldo. **Tarjeta:** deuda |
| `limite`, `diaCorte`, `diaPago` | número | Solo tarjeta; días 1–31 |
| `usd` | bool | Tarjeta en pesos que acepta cargos en dólares |
| `pagoHecho` | fecha ISO | Fecha de pago del ciclo marcado "Ya pagué" |
| `creado` | timestamp | |

### 3.3 `movs` (movimientos)
| Campo | Tipo | Notas |
|---|---|---|
| `tipo` | `'gasto'`/`'ingreso'`/`'transferencia'` | |
| `monto` | número | En la moneda de la cuenta (origen) |
| `fecha` | ISO | |
| `cuenta` | id | Cuenta afectada / origen. `null` si es pago recibido de una cuenta por cobrar |
| `cuentaDestino`, `montoDestino` | id, número | Transferencias. `montoDestino` difiere si cambian de moneda |
| `cat` | id | Categoría (vacío = Sin categoría). No aplica a transferencias |
| `desc` | texto | Puede tener saltos de línea. Requerida salvo transferencia (default "Transferencia") |
| `montoOrig`, `monedaOrig` | número, `'USD'` | Cargo en dólares a tarjeta en pesos; `monto` es lo cargado en RD$ |
| `adj` | `{id, nombre, tipo}` | Factura (imagen o PDF ≤ 20 MB). Solo gastos |
| `pago` | id | Vincula al pago pendiente que lo originó |
| `cobro`, `cobroRol` | id, `'salida'`/`'pago'` | Vincula a cuenta por cobrar |
| `meta` | id | Solo en transferencias: aporte a una meta de ahorro |
| `tarjetaPago`, `tarjetaCiclo` | `true`, ISO | Solo en transferencias: pago de tarjeta y fecha de pago del ciclo que cubrió (`null` si la tarjeta no tiene día de pago) |
| `creado` | timestamp | Desempate de orden |

### 3.4 `cats` (categorías)
`{nombre, tipo:'gasto'|'ingreso'}`. Iniciales (ids fijos para no duplicar): Supermercado, Transporte, Servicios (luz, agua, internet), Comida fuera, Salud, Software y suscripciones (gasto); Clientes, Otros ingresos (ingreso).

### 3.5 `cobros` (cuentas por cobrar)
`{tipo:'prestamo'|'servicio', quien, motivo, monto, moneda, fecha, creado}`. Lo cobrado y lo pendiente **se calculan** de los movimientos vinculados (`cobroRol:'pago'`).

### 3.6 `pagos` (pagos pendientes)
| Campo | Notas |
|---|---|
| `tipo` | `'recurrente'`/`'unico'` |
| `nombre`, `detalle`, `monto`, `moneda`, `cuenta`, `cat` | `monto` es referencia; se corrige al pagar |
| `frecuencia` | `'mensual'`/`'anual'`/`'semanal'` |
| `dia`, `mes`, `dow` | Día de cobro (1–31), mes (1–12, anual), día de semana (0=dom, semanal) |
| `proximo` | ISO. Próxima fecha a pagar (recurrente) |
| `ultimoPago` | `{mov, periodo, estado:'pagado'|'saltado'}` para mostrar estado y poder revertir |
| `vence` | ISO opcional (único) |
| `saldado` | bool: único marcado "Ya estaba pagado" |

### 3.7 `presupuestos` (límites de gasto)
| Campo | Notas |
|---|---|
| `tipo` | `'categoria'`/`'total'` |
| `cat` | id de categoría de gasto (vacío si es total) |
| `moneda` | `'DOP'`/`'USD'` |
| `monto` | Tope del período |
| `frecuencia` | `'mensual'`/`'quincenal'`/`'semanal'` |
| `creado` | timestamp |

Lo gastado **no se guarda**: se calcula. Uno solo por tipo + categoría + frecuencia + moneda (un total por frecuencia y moneda).

### 3.8 `metas` (metas de ahorro)
| Campo | Notas |
|---|---|
| `tipo` | `'objetivo'` (monto y fecha) / `'fijo'` (aporte fijo sin monto final) |
| `nombre` | texto |
| `cuentaAhorro` | id de cuenta bancaria destino |
| `cuentaOrigen` | id de cuenta bancaria habitual (opcional, `null`) |
| `moneda` | La de la cuenta de ahorro |
| `objetivo`, `fechaMeta` | Solo `objetivo` (`null` en fijo) |
| `aporteFijo` | Solo `fijo` (`null` en objetivo) |
| `frecuencia` | `'mensual'`/`'quincenal'`/`'semanal'` |
| `dia`, `dow` | Mensual: día 1–31. Semanal: día de la semana (0=dom). Quincenal: ambos `null` (días 15 y último del mes) |
| `proximo` | ISO. Próxima fecha de aporte |
| `ultimoAporte` | `{mov, periodo, estado:'aportado'|'saltado'}` para mostrar estado y poder revertir |
| `creado` | timestamp |

Lo ahorrado **no se guarda**: es la suma de los aportes (`movs` con `meta` = id; cuenta `montoDestino`).

---

## 4. Reglas de negocio

### 4.1 Efecto en balances
| Movimiento | Cuenta bancaria | Tarjeta (deuda) |
|---|---|---|
| Gasto | − monto | + monto |
| Ingreso | + monto | − monto (pago/abono) |
| Transferencia origen | − monto | + monto (avance de efectivo) |
| Transferencia destino | + montoDestino | − montoDestino (pago de tarjeta) |

- Al **crear**: aplicar efectos. Al **editar**: revertir el viejo y aplicar el nuevo (una escritura neta por cuenta). Al **borrar**: revertir.
- **Editar el balance** de una cuenta a mano no crea movimiento.
- **Borrar cuenta:** borra también sus movimientos (origen o destino) y sus facturas, con aviso del número. No revierte la otra cuenta de una transferencia.
- **Borrar categoría:** los movimientos quedan "Sin categoría".
- Las **transferencias no cuentan** como ingreso ni gasto del mes.
- Si en una transferencia las monedas difieren, se pide "Monto que llega a {cuenta}".

### 4.2 Tarjeta en pesos con cargos en dólares (`usd:true`)
- Al registrar gasto/ingreso con esa tarjeta aparece **Moneda del cargo: RD$ / US$**.
- En US$: se piden "Monto en dólares" y "Cargado en pesos". El segundo se **sugiere** con la última tasa usada (`monto/montoOrig` del cargo en US$ más reciente) y no se pisa si la usuaria lo corrigió. Se muestra la tasa resultante.
- Deuda, límite y pago siempre en pesos.

### 4.3 Avisos de tarjeta
- Próximo pago = próxima fecha con `diaPago` (si el mes no tiene ese día, último día del mes).
- Aviso en Inicio si deuda > 0, faltan ≤ `avisoDias` días y no está marcado "Ya pagué" para ese ciclo (`pagoHecho === fecha del ciclo`).
- Etiqueta óxido si faltan ≤ 3 días.

### 4.4 Pagos pendientes
- **Ocurrencia del período actual** según frecuencia (mes actual, año actual, o semana lun–dom).
- **Crear recurrente:** si la ocurrencia de este período ya pasó o es hoy, se pregunta "El de este mes tocaba el DD/MM/AA. ¿Ya lo pagaste?" **sin respuesta preseleccionada** (obligatoria). Sí → `proximo` = siguiente período; No → `proximo` = esa fecha (queda atrasado). Si la fecha aún no llega, no se pregunta.
- **Siguiente período:** semanal +7 días; mensual/anual conservan `dia` y lo recortan al último día del mes (31 → 28/29 feb → 31 mar).
- **Pagar:** crea gasto vinculado (`pago`), aplica balance y avanza `proximo`; guarda `ultimoPago`. Si luego se **borra ese gasto**, `proximo` vuelve al período pagado.
- **Ya estaba pagado:** avanza sin gasto (recurrente) o marca `saldado` (único).
- **Saltar:** solo recurrentes; avanza sin gasto, estado "saltado", con Deshacer.
- **Único:** admite abonos parciales; pendiente = monto − pagado. No se puede pagar más de lo pendiente.
- **Pago en US$ con cuenta en pesos:** pide US$ y lo cargado en RD$ (gasto con `montoOrig`).
- **Estados en lista:** Atrasado N días (óxido), vence hoy/mañana/en N días (óxido ≤3, topo ≤avisoDias), "✓ Pagado · próximo DD/MM/AA", "Saltado · próximo…", "Próximo DD/MM/AA".
- **Inicio:** avisos con botones **Saltar** (recurrentes) y **Pagar**; cifra "Por pagar este mes" = únicos pendientes + recurrentes con `proximo` ≤ fin de mes.

### 4.4b Pagar la tarjeta
- Registra una **transferencia** de la cuenta bancaria a la tarjeta (`tarjetaPago:true`): baja la deuda y baja la cuenta. No es gasto ni ingreso.
- Si la tarjeta tiene día de pago, el pago guarda `tarjetaCiclo` = fecha de pago del ciclo actual y marca la tarjeta `pagoHecho` = esa fecha: el aviso desaparece hasta el próximo ciclo.
- Si se borra ese pago en el Historial y no queda otro pago con el mismo `tarjetaCiclo` para esa tarjeta, `pagoHecho` vuelve a `null` (el aviso regresa).
- Al editar el movimiento (si sigue siendo transferencia) se conservan `tarjetaPago`, `tarjetaCiclo` y `meta`.
- "Ya pagué" se mantiene para pagos hechos antes de registrar la tarjeta (marca el ciclo sin movimiento).

### 4.4c Presupuesto: límites de gasto
- **Períodos:** mensual (del 1 al último día), quincenal (1–15 y 16–último día), semanal (lunes a domingo). Cada período empieza de cero; lo que sobra no pasa al siguiente.
- **Gastado** = suma de `monto` de los movimientos `tipo:'gasto'` con fecha dentro del período actual, cuya moneda (la de su cuenta) es la del límite y, si es por categoría, de esa categoría. En tarjetas en pesos con cargo en dólares cuenta el monto en pesos. Transferencias (pagos de tarjeta, aportes) no cuentan.
- **Cada límite muestra:** nombre (categoría o "Límite total"), frecuencia y moneda, "Faltan N días" / "Termina mañana" / "Termina hoy", barra, "Gastado RD$X de RD$Y · Quedan RD$Z" o "· Te pasaste por RD$Z", y el porcentaje.
- **Color de la barra:** pizarra (#4A6A86 claro / #9DBAD3 oscuro) hasta 80 %; topo #C2B2A3 de 80 % a 100 %; óxido #8E2A33 al pasar el 100 %. (El vino de las demás barras se cambió por pizarra para no confundirlo con el óxido.)
- **Avisos en Inicio:** "Llevas el 82% de Comida fuera" (o "de tu límite total") al llegar al 80 %; "Te pasaste de Comida fuera" en óxido al pasar el 100 %.
- **Sobrante:** al terminar un período, por cada frecuencia + moneda: sobrante = total − gastado del límite total; si no hay total, la suma de lo que sobró en cada categoría (las que se pasaron cuentan 0). Solo cuentan los límites creados antes de que empezara el período actual. Si es > 0 y la clave no está en `sobrantesDescartados`, Inicio muestra "Te sobraron RD$X del presupuesto de {noviembre | la quincena del 1 al 15 de diciembre | la semana del 7 al 13 de diciembre}. ¿Lo pasas a ahorro?" con **Pasar a ahorro** (abre Aportar con el monto y selector de meta) y **Ahora no** (guarda la clave). Al aportar el sobrante también se guarda la clave. Nada se mueve solo.

### 4.4d Presupuesto: metas de ahorro
- **Fechas de aporte:** mensual el `dia` (recortado al último día del mes), semanal el `dow`, quincenal los días 15 y último del mes. Al crear, `proximo` = primera fecha desde hoy (hoy incluido). Al editar, si cambian frecuencia o día, `proximo` se recalcula y `ultimoAporte` se borra.
- **Aporte sugerido** (con monto y fecha) = (objetivo − ahorrado) / fechas de aporte que quedan desde `proximo` hasta `fechaMeta` (mínimo 1), redondeado hacia arriba al centavo. En aporte fijo, el sugerido es el fijo.
- **Aportar** registra una **transferencia** de la cuenta de origen a la de ahorro con `meta`. El aporte normal (lista, detalle o aviso) cubre el período que toca: avanza `proximo` y guarda `ultimoAporte`. Si se borra ese aporte, `proximo` vuelve. El aporte de un **sobrante** es extra: suma a lo ahorrado pero no mueve el calendario.
- **Saltar:** avanza `proximo` sin movimiento (estado "saltado") con Deshacer por 6 s.
- **Avisos en Inicio** cuando faltan ≤ `avisoDias` días (o ya pasó): "Aporte a {meta}", monto sugerido o fijo, fecha y "toca hoy / mañana / en N días" o "Atrasado N días" (óxido ≤ 3 días, topo después), con **Saltar** y **Aportar**.
- **Progreso** (con monto): barra, "RD$X de RD$Y · Z%". Sin aportes aún: "Aporte sugerido: RD$N por quincena". Con aportes: ritmo = ahorrado / períodos pasados desde que se creó la meta (mínimo 1); si a ese ritmo la fecha del último aporte necesario cae antes o en `fechaMeta`: "Al ritmo actual llegas el DD/MM/AA"; si no: "Vas atrasada: necesitas RD$N por quincena" (N = sugerido).
- **Estados:** "toca…"/"Atrasado…" dentro de la anticipación, "✓ Aportado · próximo DD/MM/AA", "Saltado · próximo…", "Próximo aporte DD/MM/AA", "✓ Cumplida".
- **Cumplida:** con monto, al llegar al 100 % pasa a "Cumplidas" (sin Aportar ni avisos). Las metas cumplidas no salen en el selector de "Pasar a ahorro".
- **Eliminar meta:** se borra la meta; sus aportes quedan en el Historial como transferencias normales.

### 4.5 Cuentas por cobrar
- **Préstamo:** opcional "¿Salió de una de tus cuentas?" → crea transferencia de salida (`cobroRol:'salida'`). Cobros entran como transferencia sin origen (no cuentan como ingreso).
- **Trabajo o venta:** cobros entran como **ingreso** (categoría "Clientes" sugerida).
- Pagos parciales; no más que lo pendiente. Al quedar en 0 pasa a "Cobradas".
- Borrar un pago devuelve el pendiente y revierte el balance. Borrar la deuda borra sus movimientos y revierte balances.
- Inicio muestra "Por cobrar" por moneda.

### 4.6 Inicio
Saludo según hora (Buenos días <12, Buenas tardes <19, Buenas noches) + nombre. Por cada moneda en uso (la principal primero): Ingresos del mes, Gastos del mes, Neto (óxido si negativo); En cuentas, Deuda en tarjetas, Por pagar este mes, Por cobrar.

### 4.7 Historial y exportes
- Orden: fecha desc, luego `creado` desc. Agrupado por mes con totales (Todos: +ingresos −gastos).
- Filtro Cuenta incluye transferencias por origen o destino. Filtro Categoría excluye transferencias.
- **Descargar por mes** lo que se ve (pestaña + filtros):
  - **Excel (.xlsx):** título, filtros y fecha de generación; encabezado con filtro y fila fija; columnas Fecha (fecha real, formato dd/mm/yy), [Tipo], Descripción, Categoría, Cuenta (o Desde → Hacia), Monto (en "Todos" los gastos negativos en rojo), Moneda, Nota (cargo en US$, llegó, factura adjunta); totales por moneda; impresión horizontal ajustada al ancho.
  - **PDF:** carta, encabezado de tabla tinta, filas alternadas, totales, "Página N de M".
  - Nombre: `Finanzas emmymc - {Pestaña} - {Mes Año}.xlsx|pdf`.

### 4.8 Facturas
Solo gastos. Fotos > 1.5 MB o > 2200 px se reducen a JPEG 0.85. Cambiar o quitar borra el archivo anterior; borrar el gasto borra su factura.

### 4.9 Configuración
- **Perfil:** nombre, foto (subir/cambiar/quitar).
- **Preferencias:** apariencia, moneda principal (orden en Inicio y default de formularios nuevos), días de aviso, ocultar montos (desenfoca cifras; también el ojo de la barra).
- **Seguridad (implementar en la app real):** correo de recuperación, contraseña, verificación en dos pasos, bloqueo con Face ID/PIN, sesiones activas, cerrar sesión.
- **Tus datos:** descargar respaldo `.json` (perfil, cuentas, movimientos, categorías, pagos, cobros); **borrar todo** (hay que escribir BORRAR); eliminar cuenta.

---

## 5. Validaciones y textos clave
- Monto > 0; descripción requerida (salvo transferencias); fecha DD/MM/AA válida (acepta `231126`, `23/11/26`, `23/11/2026`; rechaza 31/02).
- Descripción: Enter hace salto de línea; Enter en el monto guarda.
- Transferencia: dos cuentas distintas.
- Días de tarjeta 1–31. Límite ≥ 0.
- Límite de gasto: monto > 0; categoría obligatoria si es por categoría; no se repite un límite con el mismo tipo, categoría, frecuencia y moneda ("Ya tienes un límite total mensual en RD$.").
- Meta: nombre, cuenta de ahorro (bancaria) y, según el tipo, objetivo > 0 con fecha que no haya pasado, o aporte fijo > 0. La cuenta de origen debe ser distinta de la de ahorro.
- Errores en óxido debajo del formulario; mensajes cortos en una notificación abajo ("Gasto registrado · Cuenta: RD$…").

---

## 6. Estilo (línea CRM emmymc 2026)

| Token | Claro | Oscuro |
|---|---|---|
| Fondo | `#E6ECF0` | `#141619` |
| Tarjeta | `#FFFFFF` | `#1E2D3B` |
| Tinta | `#141619` | `#E6ECF0` |
| Texto secundario | `#4A5560` | `#9AA5AE` |
| Líneas | `#D3DAE0` | `#2F3E4C` |
| Campo | `#F1F4F6` | `#16212C` |
| Acento (vino / topo) | `#4E191F` | `#C2B2A3` |
| Ingresos (pizarra) | `#4A6A86` | `#9DBAD3` |
| Alerta (óxido) | `#8E2A33` | `#E3959C` (texto) |
| Topo | `#C2B2A3` | |

- **Tipografía:** Ambit (Light/Regular/SemiBold/Bold) con Outfit de respaldo. Títulos 34px peso 300; saludo peso 200 con nombre en 600 color acento; cifras grandes peso 300; etiquetas de cifras en mayúsculas 11.5px, espaciado .12em, color acento.
- **Componentes:** barra de vidrio en píldora (blur 22px); botones píldora (primario tinta, en oscuro claro; secundario con borde suave); pestañas píldora (activa en tinta); selector segmentado tipo vidrio; tarjetas radio 26px sin sombra; campos radio 14px; ventanas radio 28px con fondo difuminado; etiquetas píldora: pizarra `#4A6A86`, vino `#4E191F`, topo `#C2B2A3`, gris línea.
- **Marca:** isotipo emmymc (incluido como máscara en el HTML); ícono de app: isotipo de mármol blanco sobre mármol negro (`icon.png`, `apple-touch-icon.png`).
- Responsive: probado a 375px y 1280px; nada desborda.

---

## 7. Del artifact a la app real

| Hoy en el artifact | En la app |
|---|---|
| Acceso por cuenta de Claude | Servicio de cuentas real (p. ej. Firebase Auth, Supabase Auth o Sign in with Apple) |
| Base de datos `data/users/{uid}/…` | Base con reglas por usuario (solo el dueño lee/escribe) |
| Archivos (facturas, foto) en el artifact | Almacenamiento privado por usuario con URLs firmadas |
| Avisos solo al abrir | **Notificaciones push** para pagos y tarjetas (`avisoDias` antes) |
| Descargas con confirmación | Compartir/guardar nativo |
| Ocultar montos por dispositivo | Igual, más bloqueo automático |

---

## 8. Pantallas de acceso (diseñadas como prototipo)

Todas en `#auth-*`, sin la barra de la app, con panel de marca a la izquierda (en celular, franja arriba).

1. **Bienvenida:** "Tus finanzas, en orden." → Crear cuenta / Ya tengo cuenta.
2. **Crear cuenta:** Apple, Google, o nombre + correo + contraseña (mín. 8, medidor de fuerza) + confirmar + aceptar términos y privacidad → Verificar correo.
3. **Iniciar sesión:** Apple, Google, o correo + contraseña (botón Ver). "¿Olvidaste tu contraseña?". Si tiene dos pasos → Código.
4. **Recuperar contraseña:** correo → mensaje neutral "Si existe una cuenta… enlace vence en 1 hora".
5. **Nueva contraseña:** nueva + confirmar.
6. **Verificar correo:** código de 6 dígitos (casillas con avance automático y pegado), reenviar con espera de 30 s.
7. **Dos pasos (al entrar):** código de 6 dígitos; "Confiar en este dispositivo 30 días"; usar código de respaldo.
8. **Activar dos pasos:** QR + clave manual → código → 10 códigos de respaldo de un solo uso.
9. **Crear PIN:** 4 dígitos + confirmar; usar Face ID; bloquear tras 5 min sin uso.
10. **Bloqueo:** avatar, "Hola, {nombre}", Face ID, teclado de PIN.
11. **Privacidad** y **Términos:** borradores de estructura (deben redactarse/revisarse por un profesional).

### Requisitos de la app real (no implementados en el artifact)
- Verificación de correo obligatoria; recuperación por enlace con vencimiento; límite de intentos y bloqueo temporal.
- Dos pasos con TOTP (app autenticadora); códigos de respaldo cifrados.
- **Sign in with Apple** obligatorio en iOS si se ofrece Google.
- **Eliminar cuenta** dentro de la app (requisito de App Store y Google Play), borrando datos y archivos.
- Sesiones por dispositivo con "cerrar las demás".
- Bloqueo biométrico/PIN local; ocultar contenido en el selector de apps.
- Política de privacidad y términos publicados; etiquetas de privacidad de las tiendas.
- Cifrado en tránsito y en reposo; respaldos.
- Primer uso guiado: nombre, moneda principal, primera cuenta, categorías.

---

## 9. Cómo leer el artifact desde Claude Code
- `index.html`: todo el prototipo (HTML, CSS y JS en un archivo). Secciones del script: datos y balances, vistas, cuentas por cobrar, pagos pendientes, facturas, detalle, configuración, prototipo de acceso, navegación, acciones, exportes (Excel/PDF escritos a mano, sin librerías), conexión.
- `ESPECIFICACION.md`: este documento.
- `icon.png`, `apple-touch-icon.png`: ícono de la app.
