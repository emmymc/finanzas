/* Idiomas de la app: español (original) e inglés.
   Las plantillas de index.html siguen en español. Este archivo traduce al inglés lo que aparece
   en pantalla (texto, placeholders, aria-label, title, alt y etiquetas de grupos) observando el DOM,
   y ofrece I18N.t() para lo que no pasa por la pantalla (Excel, PDF, nombres de archivo).
   El idioma sale del teléfono hasta que se elige uno; la elección se guarda en el dispositivo. */
(function () {
  'use strict';
  const CLAVE = 'emmymc-fin-idioma';

  function detectar() {
    try { const g = localStorage.getItem(CLAVE); if (g === 'es' || g === 'en') return g; } catch (e) {}
    const ls = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'es'];
    for (const l of ls) { const b = String(l).toLowerCase().slice(0, 2); if (b === 'es' || b === 'en') return b; }
    return 'en';
  }
  let lang = detectar();
  document.documentElement.lang = lang;

  /* ---------- meses y días ---------- */
  const MES = { enero: 'January', febrero: 'February', marzo: 'March', abril: 'April', mayo: 'May', junio: 'June', julio: 'July', agosto: 'August', septiembre: 'September', octubre: 'October', noviembre: 'November', diciembre: 'December' };
  const MES3 = { ene: 'Jan', feb: 'Feb', mar: 'Mar', abr: 'Apr', may: 'May', jun: 'Jun', jul: 'Jul', ago: 'Aug', sep: 'Sep', oct: 'Oct', nov: 'Nov', dic: 'Dec' };
  const DIA = { domingo: 'Sunday', lunes: 'Monday', martes: 'Tuesday', 'miércoles': 'Wednesday', jueves: 'Thursday', viernes: 'Friday', 'sábado': 'Saturday' };
  const RM = '(' + Object.keys(MES).join('|') + ')';
  const RD = '(' + Object.keys(DIA).join('|') + ')';
  const mes = s => MES[String(s).toLowerCase()] || s;
  const dia = s => DIA[String(s).toLowerCase()] || s;

  /* ---------- frases fijas ---------- */
  const D = {
    // presupuesto y metas
    'Presupuesto': 'Budget', 'Gastos': 'Spending', 'Ahorro': 'Savings', 'Quincenal': 'Twice a month', 'quincenal': 'twice a month',
    'Nuevo límite': 'New limit', 'Editar límite': 'Edit limit', 'Límite de gasto': 'Spending limit', 'Nueva meta': 'New goal', 'Editar meta': 'Edit goal', 'Meta de ahorro': 'Savings goal',
    'Cuánto quieres gastar como máximo.': 'The most you want to spend.', 'Lo que vas apartando para tus metas.': 'What you set aside for your goals.',
    'Sin límites de gasto': 'No spending limits',
    'Pon un tope por categoría (por ejemplo, Comida fuera) o un total para todo lo que gastas en el mes, la quincena o la semana.': 'Set a cap per category (for example, Eating out) or a total for everything you spend in the month, half-month or week.',
    'Sin metas de ahorro': 'No savings goals',
    'Crea una meta con monto y fecha (por ejemplo, un fondo de emergencia) o un aporte fijo cada mes, quincena o semana.': 'Create a goal with an amount and date (for example, an emergency fund) or a fixed contribution every month, half-month or week.',
    'Límite total': 'Total limit', 'Categoría eliminada': 'Deleted category', 'Termina hoy': 'Ends today', 'Termina mañana': 'Ends tomorrow',
    'Por categoría': 'By category', 'Total del período': 'Period total', 'Categoría de gasto': 'Expense category', 'Elige una categoría': 'Choose a category', 'Límite': 'Limit',
    'Elige la categoría.': 'Choose the category.', 'Límite guardado': 'Limit saved', 'Límite eliminado': 'Limit deleted',
    'Tus gastos no cambian; solo se quita el límite.': 'Your expenses don’t change; only the limit is removed.',
    'Gastos del período': 'Expenses this period', 'Todavía no hay gastos en este período.': 'No expenses in this period yet.',
    'En curso': 'In progress', 'Cumplidas': 'Reached', '✓ Cumplida': '✓ Reached', 'Aportar': 'Contribute', 'Aportes': 'Contributions',
    'toca hoy': 'due today', 'toca mañana': 'due tomorrow', 'Todavía no hay aportes.': 'No contributions yet.', 'No tiene aportes registrados.': 'It has no recorded contributions.',
    'por mes': 'per month', 'por quincena': 'per half-month', 'por semana': 'per week',
    'sugerido por mes': 'suggested per month', 'sugerido por quincena': 'suggested per half-month', 'sugerido por semana': 'suggested per week',
    'Con monto y fecha': 'Amount and date', 'Aporte fijo': 'Fixed contribution', '¿Para qué ahorras?': 'What are you saving for?', 'Ej.: Fondo de emergencia': 'E.g.: Emergency fund',
    'Cuenta de ahorro': 'Savings account', 'Sale de (opcional)': 'Comes from (optional)', 'Sale de': 'Comes from', 'Elegir al aportar': 'Choose when contributing',
    'Monto objetivo': 'Target amount', 'Para el': 'By', 'Día de aporte': 'Contribution day', 'Aporte sugerido': 'Suggested contribution', 'Aporte': 'Contribution',
    'Próximo aporte': 'Next contribution', 'Ahorrado hasta hoy': 'Saved so far', 'Días 15 y último del mes': 'The 15th and the last day of the month',
    'Escribe para qué ahorras.': 'Enter what you’re saving for.', 'Elige la cuenta de ahorro.': 'Choose the savings account.',
    'La cuenta de origen tiene que ser distinta de la de ahorro.': 'The source account has to be different from the savings account.',
    'Escribe el monto que quieres juntar.': 'Enter the amount you want to save.', 'La fecha de la meta ya pasó.': 'The goal date has already passed.',
    'Escribe cuánto vas a aportar cada vez.': 'Enter how much you’ll contribute each time.', 'Meta guardada': 'Goal saved', 'Meta eliminada': 'Goal deleted',
    'Primero agrega una cuenta bancaria': 'Add a bank account first', 'La meta necesita una cuenta de ahorro donde guardar los aportes.': 'The goal needs a savings account to hold the contributions.',
    'Pasar a ahorro': 'Move to savings', 'Ahora no': 'Not now', '¿Lo pasas a ahorro?': 'Move it to savings?', 'Te sobraron': 'You have',
    'Listo, no te lo vuelvo a mostrar': 'Done, I won’t show it again', 'Primero crea una meta de ahorro': 'Create a savings goal first', 'Meta': 'Goal',
    'Necesitas otra cuenta bancaria para aportar desde ella.': 'You need another bank account to contribute from.',
    'Se registra como transferencia a tu cuenta de ahorro: no cuenta como gasto.': 'It’s recorded as a transfer to your savings account: it doesn’t count as an expense.',
    'La cuenta de ahorro de esta meta ya no existe. Edita la meta.': 'This goal’s savings account no longer exists. Edit the goal.',
    'Elige la cuenta de donde sale el dinero.': 'Choose the account the money comes from.', 'Escribe el monto.': 'Enter the amount.',
    'Pagar tarjeta': 'Pay card', 'Lo pagas desde': 'Pay from', 'Primero agrega una cuenta bancaria en Mis cuentas.': 'Add a bank account in My accounts first.',
    'Del 1 al último día del mes.': 'From the 1st to the last day of the month.', 'Del 1 al 15 y del 16 al último día del mes.': 'From the 1st to the 15th and from the 16th to the last day of the month.', 'De lunes a domingo.': 'Monday to Sunday.',
    // barra, menú y generales
    'emmymc · Finanzas, inicio': 'emmymc · Finanzas, home',
    'Inicio': 'Home', 'Mis cuentas': 'My accounts', 'Por cobrar': 'Receivables', 'Por pagar': 'Bills',
    'Historial': 'History', 'Categorías': 'Categories', 'Configuración': 'Settings', 'Apariencia': 'Appearance',
    'Auto': 'Auto', 'Claro': 'Light', 'Oscuro': 'Dark',
    'Ocultar montos': 'Hide amounts', 'Mostrar montos': 'Show amounts', 'Registrar': 'Add', 'Abrir menú': 'Open menu',
    'Cargando…': 'Loading…', 'Cargando tus datos…': 'Loading your data…',
    'Guardar': 'Save', 'Guardar cambios': 'Save changes', 'Cancelar': 'Cancel', 'Eliminar': 'Delete', 'Editar': 'Edit',
    'Cerrar': 'Close', 'Volver': 'Back', 'Agregar': 'Add', 'Quitar': 'Remove', 'Cambiar': 'Change', 'Ver': 'View',
    'Ocultar': 'Hide', 'Descargar': 'Download', 'Importar': 'Import', 'Activar': 'Turn on', 'Desactivar': 'Turn off',
    'Deshacer': 'Undo', 'Listo': 'Done', 'Prototipo': 'Prototype', 'Continuar': 'Continue',
    'Pesos (RD$)': 'Pesos (RD$)', 'Dólares (US$)': 'Dollars (US$)', 'Pesos': 'Pesos', 'Dólares': 'Dollars',
    'Moneda': 'Currency', 'Monto': 'Amount', 'Fecha': 'Date', 'Categoría': 'Category', 'Cuenta': 'Account',
    'Descripción': 'Description', 'Descripción (opcional)': 'Description (optional)', 'Banco': 'Bank', 'Balance': 'Balance',
    'Deuda': 'Debt', 'Desde': 'From', 'Hacia': 'To', 'Tipo': 'Type', 'Nota': 'Note', 'Mes': 'Month', 'Detalle': 'Details',
    'Gasto': 'Expense', 'Ingreso': 'Income', 'Transferencia': 'Transfer',
    'Gastos': 'Expenses', 'Ingresos': 'Income', 'Transferencias': 'Transfers', 'Todos': 'All',
    'Sin categoría': 'Uncategorized', 'Cuenta eliminada': 'Deleted account', 'cuenta eliminada': 'deleted account',
    'Elige un banco': 'Choose a bank', 'Elige una cuenta': 'Choose an account', 'Abrir calendario': 'Open calendar',
    'DD/MM/AA': 'DD/MM/YY', '1 a 31': '1 to 31', '0.00': '0.00',
    'Escribe la fecha como DD/MM/AA.': 'Enter the date as DD/MM/YY.',
    'Escribe la fecha como DD/MM/AA, o déjala vacía.': 'Enter the date as DD/MM/YY, or leave it empty.',
    'Escribe un monto mayor que cero.': 'Enter an amount greater than zero.',
    'Cambios guardados': 'Changes saved', 'Eliminado': 'Deleted', 'Eliminada': 'Deleted',
    'vence hoy': 'due today', 'vence mañana': 'due tomorrow', 'hoy': 'today',

    // categorías iniciales
    'Supermercado': 'Groceries', 'Transporte': 'Transportation', 'Servicios (luz, agua, internet)': 'Utilities (power, water, internet)',
    'Comida fuera': 'Eating out', 'Salud': 'Health', 'Software y suscripciones': 'Software and subscriptions',
    'Clientes': 'Clients', 'Otros ingresos': 'Other income',

    // inicio
    'Buenos días': 'Good morning', 'Buenas tardes': 'Good afternoon', 'Buenas noches': 'Good evening',
    'Tu dinero en un solo lugar: cuentas, pagos y lo que te deben.': 'Your money in one place: accounts, bills and what you’re owed.',
    'Registrar movimiento': 'Add transaction', 'Avisos': 'Reminders',
    'Neto del mes': 'Net this month', 'En cuentas': 'In accounts', 'Deuda en tarjetas': 'Credit card debt',
    'Por pagar este mes': 'Due this month',
    'Agrega tu primera cuenta': 'Add your first account',
    'Empieza registrando tus cuentas y tarjetas con su balance actual.': 'Start by adding your accounts and cards with their current balance.',
    'Ya pagué': 'I paid it', 'Saltar': 'Skip', 'Pagar': 'Pay',

    // cuentas
    'Cuentas bancarias': 'Bank accounts', 'Tarjetas de crédito': 'Credit cards',
    'Cuenta bancaria': 'Bank account', 'Tarjeta de crédito': 'Credit card',
    'Sin cuentas bancarias': 'No bank accounts',
    'Agrega tu cuenta de ahorro o corriente con su balance actual.': 'Add your savings or checking account with its current balance.',
    'Sin tarjetas': 'No cards',
    'Agrega tus tarjetas con su deuda, límite y fechas de corte y pago.': 'Add your cards with their debt, limit, and statement and due dates.',
    'Nueva cuenta': 'New account', 'Nueva tarjeta': 'New card', 'Acepta US$': 'Accepts US$',
    'Agregar cuenta': 'Add account', 'Agregar tarjeta': 'Add card', 'Editar cuenta': 'Edit account', 'Editar tarjeta': 'Edit card',
    'Nombre de la cuenta': 'Account name', 'Ej.: Ahorros Popular': 'E.g.: Popular savings',
    'Balance actual': 'Current balance',
    'Cambiarlo aquí ajusta el balance sin crear un movimiento.': 'Changing it here adjusts the balance without creating a transaction.',
    'Nombre de la tarjeta': 'Card name', 'Ej.: Visa Gold BHD': 'E.g.: Visa Gold BHD',
    'Deuda actual': 'Current debt', 'Límite de crédito': 'Credit limit', 'Día de corte': 'Statement day', 'Día de pago': 'Due day',
    'Los avisos pasan al próximo pago. No crea movimiento ni cambia la deuda.': 'Reminders move on to the next payment. It doesn’t create a transaction or change the debt.',
    'Acepta cargos en dólares': 'Accepts charges in dollars',
    'Puedes registrar consumos en US$; el banco los cobra en pesos.': 'You can record purchases in US$; the bank charges them in pesos.',
    'Guardar cuenta': 'Save account', 'Guardar tarjeta': 'Save card',
    'Escribe un nombre.': 'Enter a name.', 'Revisa el monto.': 'Check the amount.', 'Revisa el límite.': 'Check the limit.',
    'El día de corte debe ser entre 1 y 31.': 'The statement day must be between 1 and 31.',
    'El día de pago debe ser entre 1 y 31.': 'The due day must be between 1 and 31.',
    'Cuenta agregada': 'Account added', 'Tarjeta agregada': 'Card added',

    // movimientos
    'Primero agrega una cuenta': 'Add an account first',
    'Cada movimiento se registra en una cuenta o tarjeta para actualizar su balance.': 'Each transaction is recorded in an account or card to update its balance.',
    'Editar movimiento': 'Edit transaction', 'Registrar pago': 'Record payment',
    'Moneda del cargo': 'Charge currency', 'Cargado en pesos': 'Charged in pesos', 'Monto que llega': 'Amount received',
    'Las cuentas son de monedas distintas: escribe cuánto recibió la cuenta destino.': 'The accounts use different currencies: enter how much the destination account received.',
    'Factura (opcional)': 'Receipt (optional)', 'Monto en dólares': 'Amount in dollars', 'Monto en pesos': 'Amount in pesos',
    'Ej.: Compra en el súper': 'E.g.: Grocery shopping', 'Ej.: Pago de cliente, logo': 'E.g.: Client payment, logo',
    'Ej.: Retiro del cajero, pago de tarjeta': 'E.g.: ATM withdrawal, card payment',
    'Guardar gasto': 'Save expense', 'Guardar ingreso': 'Save income', 'Guardar transferencia': 'Save transfer',
    'Elige la cuenta de donde sale el dinero.': 'Choose the account the money comes from.',
    'Elige la cuenta afectada.': 'Choose the affected account.',
    'Elige la cuenta a donde va el dinero.': 'Choose the account the money goes to.',
    'Elige dos cuentas distintas.': 'Choose two different accounts.',
    'Escribe cuánto cargó el banco en pesos.': 'Enter how much the bank charged in pesos.',
    'Escribe una descripción.': 'Enter a description.', 'Subiendo factura…': 'Uploading receipt…',
    'No se pudo subir la factura. Revisa tu conexión e inténtalo de nuevo.': 'Couldn’t upload the receipt. Check your connection and try again.',
    'Movimiento actualizado': 'Transaction updated', 'Pago registrado': 'Payment recorded',
    'Transferencia registrada': 'Transfer recorded', 'Gasto registrado': 'Expense recorded', 'Ingreso registrado': 'Income recorded',
    '¡Pagado completo!': 'Paid in full!',
    'Se sugiere con tu última tasa; corrígelo con lo que cargó el banco.': 'Suggested with your last rate; correct it with what the bank charged.',
    'Escribe lo que el banco cargó en pesos.': 'Enter what the bank charged in pesos.',
    'Tu sesión no tiene permiso. Cierra sesión y vuelve a entrar.': 'Your session doesn’t have permission. Sign out and sign back in.',
    'Se llenó el espacio de la base de datos. Borra movimientos viejos para seguir.': 'The database is full. Delete old transactions to continue.',
    'No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.': 'Couldn’t save. Check your connection and try again.',

    // historial
    'Todos los movimientos': 'All transactions', 'Toca un movimiento para ver sus detalles.': 'Tap a transaction to see its details.',
    'Todos los meses': 'All months', 'Todas las categorías': 'All categories', 'Todas las cuentas': 'All accounts',
    'Quitar filtros': 'Clear filters', 'Nada con estos filtros': 'Nothing matches these filters',
    'Los movimientos que registres aparecerán aquí, agrupados por mes.': 'The transactions you record will show up here, grouped by month.',
    'Ver factura': 'View receipt',
    'Las descargas no están disponibles aquí.': 'Downloads aren’t available here.', 'Descarga lista': 'Download ready',
    'Espera un momento e inténtalo de nuevo.': 'Wait a moment and try again.', 'No se pudo descargar el archivo.': 'Couldn’t download the file.',
    // exportar
    'Desde → Hacia': 'From → To', 'Desde -> Hacia': 'From -> To', 'Factura adjunta': 'Receipt attached',
    'Finanzas personales': 'Personal finances', 'No hay registros con estos filtros.': 'There are no records with these filters.',

    // categorías
    'Organiza tus gastos e ingresos a tu manera.': 'Organize your expenses and income your way.',
    'Nuevo nombre': 'New name', 'Nombre de la categoría': 'Category name', '1 movimiento': '1 transaction',
    'Esa categoría ya existe': 'That category already exists', 'Categoría agregada': 'Category added',
    'Categoría actualizada': 'Category updated', 'Categoría eliminada': 'Category deleted',
    'Esta categoría no tiene movimientos.': 'This category has no transactions.',

    // cuentas por cobrar
    'Préstamo': 'Loan', 'Trabajo o venta': 'Work or sale', 'Sin detalle': 'No details', 'Pendiente': 'Outstanding',
    'Cobrado': 'Collected', 'Pago': 'Payment', 'Te deben': 'You’re owed', 'Cuentas por cobrar': 'Receivables',
    'Lo que te deben, quién y por qué.': 'What you’re owed, by whom and why.',
    'Nueva cuenta por cobrar': 'New receivable', 'Cuenta por cobrar': 'Receivable',
    'Pendientes': 'Pending', 'Cobradas': 'Collected', 'Nadie te debe nada': 'Nobody owes you anything',
    'Cuando prestes dinero o un cliente te deba un trabajo, anótalo aquí.': 'When you lend money or a client owes you for some work, write it down here.',
    'Aún no hay cuentas cobradas': 'No collected receivables yet',
    'Las que terminen de pagarte aparecerán aquí.': 'The ones fully paid will show up here.',
    'Todavía no hay pagos registrados.': 'No payments recorded yet.',
    'Salida del préstamo': 'Loan disbursement', 'salida del préstamo': 'loan disbursement',
    'Pago recibido': 'Payment received', 'pago recibido': 'payment received',
    'Cobrada completa': 'Fully collected', '¡Cobrada completa!': 'Fully collected!',
    '¿Quién te debe?': 'Who owes you?', 'Ej.: Mi agencia': 'E.g.: My agency', '¿Por qué?': 'What for?',
    'Ej.: Préstamo para pagar el hosting': 'E.g.: Loan to pay for hosting',
    '¿Salió de una de tus cuentas?': 'Did it come out of one of your accounts?',
    'Pagos y movimientos': 'Payments and transactions',
    'Cuando te pague, el dinero entra a tu cuenta sin contar como ingreso del mes.': 'When they pay you, the money goes into your account without counting as income for the month.',
    'Cuando te pague, cuenta como ingreso del mes.': 'When they pay you, it counts as income for the month.',
    'No, ya salió antes / no registrar': 'No, it came out earlier / don’t record it',
    'Agrega la cuenta donde vas a recibir el dinero.': 'Add the account where you’ll receive the money.',
    'Monto recibido': 'Amount received',
    'Si te pagó solo una parte, cambia el monto; el resto queda pendiente.': 'If they only paid part of it, change the amount; the rest stays outstanding.',
    '¿A qué cuenta entró?': 'Which account did it go into?', 'Categoría del ingreso': 'Income category', 'Guardar pago': 'Save payment',
    'Escribe quién te debe.': 'Enter who owes you.', 'Cuenta por cobrar guardada': 'Receivable saved',
    'Salida eliminada': 'Disbursement deleted', 'Pago eliminado': 'Payment deleted',
    '¿Eliminar la salida del préstamo?': 'Delete the loan disbursement?', '¿Eliminar este pago?': 'Delete this payment?',
    'No tiene pagos registrados.': 'It has no recorded payments.',

    // pagos pendientes
    'Mensual': 'Monthly', 'Anual': 'Yearly', 'Semanal': 'Weekly', 'mensual': 'monthly', 'anual': 'yearly', 'semanal': 'weekly',
    'Sin fecha': 'No date', '✓ Pagado': '✓ Paid', 'Pagado': 'Paid', 'Saltado': 'Skipped',
    'Atrasados': 'Overdue', 'Esta semana': 'This week', 'Al día': 'Up to date', 'Pagados': 'Paid',
    'Sin pagos recurrentes': 'No recurring bills',
    'Agrega lo que pagas cada mes, año o semana: Claude, internet, celular…': 'Add what you pay every month, year or week: Claude, internet, phone…',
    'Sin pagos únicos': 'No one-time bills',
    'Anota facturas o deudas que pagas una sola vez, completas o por partes.': 'Write down bills or debts you pay only once, in full or in installments.',
    'Pagos pendientes': 'Bills', 'Lo que tienes que pagar y lo que se repite.': 'What you have to pay and what repeats.',
    'Nuevo pago': 'New bill', 'Pago pendiente': 'Bill', 'Recurrentes': 'Recurring', 'Únicos': 'One-time',
    'Recurrente': 'Recurring', 'Pago único': 'One-time payment', '¿Qué pagas?': 'What do you pay?',
    'Ej.: Claude Pro, Internet Claro': 'E.g.: Claude Pro, Claro internet', 'Frecuencia': 'Frequency',
    'Día de cobro': 'Billing day', 'Día de la semana': 'Day of the week',
    'No, está pendiente': 'No, it’s pending', 'Sí, ya lo pagué': 'Yes, I already paid it',
    'Fecha límite (opcional)': 'Due date (optional)', 'Lo pagas con': 'You pay it with', 'Elegir al pagar': 'Choose when paying',
    'Más opciones': 'More options', 'Pagos registrados': 'Recorded payments',
    'Escribe qué pagas.': 'Enter what you pay.', 'Pago guardado': 'Bill saved',
    'Lo pagaste con': 'You paid it with', 'Ya estaba pagado': 'It was already paid',
    '“Ya estaba pagado” no crea gasto ni cambia tus balances.': '“It was already paid” doesn’t create an expense or change your balances.',
    'Primero agrega una cuenta en Mis cuentas.': 'First add an account in My accounts.',
    'Calculado con tu última tasa; corrígelo con lo que cargó el banco.': 'Calculated with your last rate; correct it with what the bank charged.',
    'Escribe lo que cargó el banco en pesos.': 'Enter what the bank charged in pesos.',
    'Elige la cuenta.': 'Choose the account.', 'Escribe el monto.': 'Enter the amount.',
    'Abono registrado': 'Partial payment recorded', 'Marcado como pagado': 'Marked as paid', 'Listo, se deshizo': 'Done, undone',

    // facturas y detalle
    'Factura': 'Receipt', 'Quitar factura': 'Remove receipt', 'Adjuntar factura (foto o PDF)': 'Attach receipt (photo or PDF)',
    'se guarda al guardar el gasto': 'saved when you save the expense', 'Abrir PDF': 'Open PDF',
    'Abrir en pestaña nueva': 'Open in a new tab', 'No se pudo abrir el archivo': 'Couldn’t open the file',
    'El archivo pesa más de 700 KB. Usa una foto o un PDF más liviano.': 'The file is larger than 700 KB. Use a lighter photo or PDF.',
    'Solo fotos (JPG, PNG) o PDF.': 'Only photos (JPG, PNG) or PDF.',
    'El PDF pesa más de 700 KB. Toma una foto de la factura o usa un PDF más liviano.': 'The PDF is larger than 700 KB. Take a photo of the receipt or use a lighter PDF.',
    'El archivo pesa más de 20 MB.': 'The file is larger than 20 MB.',
    'Detalle del movimiento': 'Transaction details', 'Entró a': 'Went into', 'Llegó': 'Received', 'Cargo original': 'Original charge',
    'Registrado': 'Recorded', 'Toca para verla': 'Tap to view it', 'Abrir cuenta por cobrar': 'Open receivable',
    '¿Eliminar este movimiento?': 'Delete this transaction?', 'Movimiento eliminado': 'Transaction deleted',
    'No tiene movimientos registrados. Esto no se puede deshacer.': 'It has no recorded transactions. This can’t be undone.',

    // configuración
    'Tu perfil, tus preferencias y la seguridad de tu cuenta.': 'Your profile, your preferences and your account security.',
    'Perfil': 'Profile', 'Cambiar foto': 'Change photo', 'Subir foto': 'Upload photo',
    'La foto no está disponible aquí.': 'Photos aren’t available here.', 'Tu nombre': 'Your name',
    'Cómo quieres que te salude la app': 'How you want the app to greet you', 'Se usa en el saludo de Inicio.': 'Used in the greeting on Home.',
    'Guardar nombre': 'Save name', 'Preferencias': 'Preferences', 'Idioma': 'Language', 'Se guarda en este dispositivo.': 'Saved on this device.',
    'Moneda principal': 'Main currency',
    'Va primero en Inicio y es la que traen las cuentas y pagos nuevos.': 'Shown first on Home and used by new accounts and bills.',
    'Avisos de pago': 'Payment reminders',
    'Cuántos días antes aparecen en Inicio los pagos y tarjetas por vencer.': 'How many days ahead upcoming bills and cards show up on Home.',
    'Tapa las cifras en este dispositivo, por si abres la app delante de alguien. También con el ojo de la barra.': 'Covers the figures on this device, in case you open the app in front of someone. Also with the eye in the top bar.',
    'Seguridad': 'Security', 'Correo de la cuenta': 'Account email', 'verificado': 'verified', 'sin verificar': 'not verified',
    'Contraseña': 'Password', 'Cambia tu contraseña de acceso.': 'Change your sign-in password.', 'Bloqueo con PIN': 'PIN lock',
    'Pide un PIN de 4 dígitos al abrir la app en este dispositivo.': 'Asks for a 4-digit PIN when opening the app on this device.',
    'Verificación en dos pasos': 'Two-step verification', 'Disponible pronto.': 'Coming soon.',
    'Cerrar sesión': 'Sign out', 'En este dispositivo.': 'On this device.', 'Tus datos': 'Your data',
    'Descargar respaldo': 'Download backup',
    'Todos tus datos en un archivo (.json): cuentas, movimientos, categorías, pagos y cuentas por cobrar.': 'All your data in one file (.json): accounts, transactions, categories, bills and receivables.',
    'Importar respaldo': 'Import backup',
    'Carga un archivo .json descargado de esta app o de la versión anterior en Claude. Las facturas no vienen en el respaldo.': 'Load a .json file downloaded from this app or from the earlier version in Claude. Receipts aren’t included in the backup.',
    'Borrar todos los datos': 'Delete all data',
    'Elimina cuentas, movimientos, pagos, cuentas por cobrar, categorías y facturas. No se puede deshacer.': 'Deletes accounts, transactions, bills, receivables, categories and receipts. This can’t be undone.',
    'Borrar todo': 'Delete everything', 'Eliminar cuenta': 'Delete account', 'Borra tu cuenta y todos tus datos.': 'Deletes your account and all your data.',
    'Correo de recuperación': 'Recovery email', 'Correo': 'Email', 'Ese correo no parece válido': 'That email doesn’t look valid',
    'Correo guardado': 'Email saved', 'Correo quitado': 'Email removed',
    '¿Desactivar la verificación en dos pasos?': 'Turn off two-step verification?',
    'Prototipo: en la app pedirá tu contraseña para confirmar.': 'Prototype: the app will ask for your password to confirm.',
    'Foto quitada': 'Photo removed', 'Bloqueo desactivado en este dispositivo': 'Lock turned off on this device',
    'Sesión cerrada': 'Signed out', 'Respaldo listo': 'Backup ready', 'No se pudo descargar el respaldo': 'Couldn’t download the backup',
    '¿Borrar todos tus datos?': 'Delete all your data?',
    'Se eliminan para siempre tus cuentas, movimientos, pagos, cuentas por cobrar, categorías y facturas. Te recomiendo descargar un respaldo antes. Para confirmar, escribe': 'Your accounts, transactions, bills, receivables, categories and receipts will be deleted forever. I recommend downloading a backup first. To confirm, type',
    'BORRAR': 'DELETE', 'Escribe BORRAR': 'Type DELETE',
    'No se borró nada: hay que escribir BORRAR': 'Nothing was deleted: you have to type DELETE',
    'Borrando…': 'Deleting…', 'Listo: se borraron todos tus datos': 'Done: all your data was deleted',
    '¿Eliminar tu cuenta?': 'Delete your account?',
    'Se borran tu cuenta y todos tus datos para siempre. Te recomiendo descargar un respaldo antes. Para confirmar, escribe tu contraseña.': 'Your account and all your data will be deleted forever. I recommend downloading a backup first. To confirm, type your password.',
    'Eliminando…': 'Deleting…', 'Tu cuenta fue eliminada': 'Your account was deleted',
    'Moneda principal guardada': 'Main currency saved', 'Elige una imagen': 'Choose an image', 'Subiendo foto…': 'Uploading photo…',
    'Foto actualizada': 'Photo updated', 'No se pudo subir la foto': 'Couldn’t upload the photo', 'Nombre quitado': 'Name removed',
    'Ese archivo no es un respaldo de Finanzas.': 'That file isn’t a Finanzas backup.', '¿Importar este respaldo?': 'Import this backup?',
    'Importando…': 'Importing…', 'No se pudo importar el respaldo': 'Couldn’t import the backup',
    'Tus datos están tardando en cargar. Revisa tu conexión; sigo intentando.': 'Your data is taking a while to load. Check your connection; I’ll keep trying.',
    'No se pudieron cargar tus datos. Recarga la página más tarde.': 'Couldn’t load your data. Reload the page later.',

    // acceso
    'Bienvenida': 'Welcome', 'Crear cuenta': 'Create account', 'Iniciar sesión': 'Sign in', 'Recuperar contraseña': 'Reset password',
    'Nueva contraseña': 'New password', 'Verifica tu correo': 'Verify your email', 'Dos pasos': 'Two steps', 'Desbloquear': 'Unlock',
    'Activar dos pasos': 'Turn on two-step verification', 'Crear PIN': 'Create PIN', 'Privacidad': 'Privacy', 'Términos': 'Terms',
    'Mostrar contraseña': 'Show password', 'Continuar con Apple': 'Continue with Apple', 'Continuar con Google': 'Continue with Google',
    'o con tu correo': 'or with your email',
    'Tus finanzas,': 'Your finances,', 'en orden.': 'in order.',
    'Cuentas, tarjetas, pagos y lo que te deben, en un solo lugar.': 'Accounts, cards, bills and what you’re owed, all in one place.',
    'Ya tengo cuenta': 'I already have an account', 'Empieza en menos de un minuto.': 'Get started in less than a minute.',
    'Nombre': 'Name', 'Cómo te llamas': 'Your name', 'tu@correo.com': 'you@email.com', 'Mínimo 8 caracteres': 'At least 8 characters',
    'Confirmar contraseña': 'Confirm password', 'Acepto los': 'I accept the', 'términos': 'terms', 'y la': 'and the',
    'política de privacidad': 'privacy policy', '¿Ya tienes cuenta?': 'Already have an account?', 'Inicia sesión': 'Sign in',
    'Qué bueno verte otra vez.': 'Good to see you again.', '¿Olvidaste tu contraseña?': 'Forgot your password?',
    '¿No tienes cuenta?': 'Don’t have an account?', 'Crea una': 'Create one',
    'Escribe tu correo y te enviaremos un enlace para crear una nueva.': 'Enter your email and we’ll send you a link to create a new one.',
    'Enviar enlace': 'Send link', 'Revisa tu correo.': 'Check your email.',
    'Si existe una cuenta con ese correo, te llegó un enlace que vence en 1 hora. Revisa también la carpeta de spam.': 'If there’s an account with that email, you got a link that expires in 1 hour. Also check your spam folder.',
    'Volver a iniciar sesión': 'Back to sign in',
    'Elige una contraseña que no uses en otro sitio.': 'Choose a password you don’t use anywhere else.',
    'Contraseña actual': 'Current password', 'Guardar contraseña': 'Save password',
    'Te enviamos un enlace a': 'We sent a link to', 'tu correo': 'your email',
    '. Ábrelo y luego vuelve aquí. Revisa también la carpeta de spam.': '. Open it and then come back here. Also check your spam folder.',
    'Ya lo verifiqué': 'I’ve verified it', 'Reenviar correo': 'Resend email', 'Usar otro correo': 'Use another email',
    'Escribe el código de 6 dígitos de tu app autenticadora.': 'Enter the 6-digit code from your authenticator app.',
    'Confiar en este dispositivo por 30 días': 'Trust this device for 30 days', 'Usar un código de respaldo': 'Use a backup code',
    'Hola': 'Hi', 'Desbloquea para ver tus finanzas.': 'Unlock to see your finances.', '¿Olvidaste tu PIN?': 'Forgot your PIN?',
    'Escanea este código': 'Scan this code',
    'con Google Authenticator, 1Password o la app de contraseñas del iPhone.': 'with Google Authenticator, 1Password or the iPhone Passwords app.',
    '¿No puedes escanear? Escribe esta clave:': 'Can’t scan? Type this key:', '(ejemplo)': '(example)',
    'Escribe el código': 'Enter the code', 'de 6 dígitos que muestra la app.': 'with 6 digits the app shows.',
    'Guarda tus códigos de respaldo': 'Save your backup codes',
    'Sirven si pierdes el teléfono. Cada uno se usa una sola vez.': 'They help if you lose your phone. Each one works only once.',
    'Listo, los guardé': 'Done, I saved them', 'Código QR de ejemplo': 'Sample QR code',
    'Un PIN de 4 dígitos para abrir la app en este dispositivo.': 'A 4-digit PIN to open the app on this device.',
    'PIN': 'PIN', 'Repite el PIN': 'Repeat the PIN', 'Bloquear tras 5 minutos sin uso': 'Lock after 5 minutes of inactivity',
    'Activar bloqueo': 'Turn on lock',
    'Cuentas, tarjetas, pagos y cuentas por cobrar, en orden y en tu bolsillo.': 'Accounts, cards, bills and receivables, in order and in your pocket.',
    'Muy débil': 'Very weak', 'Débil': 'Weak', 'Aceptable': 'Fair', 'Buena': 'Good', 'Fuerte': 'Strong',
    'Un momento…': 'One moment…', 'Escribe tu nombre.': 'Enter your name.', 'Escribe un correo válido.': 'Enter a valid email.',
    'La contraseña debe tener al menos 8 caracteres.': 'The password must be at least 8 characters long.',
    'Las contraseñas no coinciden.': 'The passwords don’t match.',
    'Debes aceptar los términos y la política de privacidad.': 'You must accept the terms and the privacy policy.',
    'Escribe tu contraseña.': 'Enter your password.', 'Escribe tu contraseña actual.': 'Enter your current password.',
    'Contraseña guardada': 'Password saved', 'Contraseña cambiada': 'Password changed',
    'Todavía no aparece verificado. Abre el enlace del correo y vuelve a intentarlo.': 'It doesn’t show as verified yet. Open the link in the email and try again.',
    'El PIN debe tener 4 números.': 'The PIN must have 4 digits.', 'Los PIN no coinciden.': 'The PINs don’t match.',
    'Bloqueo activado en este dispositivo': 'Lock turned on for this device',
    'Demasiados intentos. Inicia sesión con tu contraseña.': 'Too many attempts. Sign in with your password.',
    'Correo reenviado': 'Email resent',
    'Cerraremos la sesión en este dispositivo. Entra con tu correo y contraseña, y luego crea un PIN nuevo en Configuración.': 'We’ll sign you out on this device. Sign in with your email and password, then create a new PIN in Settings.',
    'Correo verificado': 'Email verified', 'Correo verificado. Ya puedes iniciar sesión.': 'Email verified. You can sign in now.',
    'Correo o contraseña incorrectos.': 'Wrong email or password.',
    'Ya existe una cuenta con ese correo. Inicia sesión o recupera tu contraseña.': 'An account with that email already exists. Sign in or reset your password.',
    'Esa contraseña es muy débil. Usa al menos 8 caracteres.': 'That password is too weak. Use at least 8 characters.',
    'Ese correo no parece válido.': 'That email doesn’t look valid.',
    'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.': 'Too many attempts. Wait a few minutes and try again.',
    'Sin conexión. Revisa tu internet.': 'No connection. Check your internet.',
    'El enlace venció. Pide uno nuevo.': 'The link expired. Ask for a new one.',
    'El enlace ya se usó o no es válido. Pide uno nuevo.': 'The link was already used or isn’t valid. Ask for a new one.',
    'Por seguridad, cierra sesión, vuelve a entrar e inténtalo otra vez.': 'For security, sign out, sign back in and try again.',
    'Esta cuenta está desactivada.': 'This account is disabled.',

    // aviso para instalar en iPhone / iPad
    'Instalar Finanzas': 'Install Finanzas', 'Instala Finanzas en tu iPhone': 'Install Finanzas on your iPhone',
    'Instala Finanzas en tu iPad': 'Install Finanzas on your iPad',
    'En Safari, toca el botón Compartir y elige “Agregar a pantalla de inicio”.': 'In Safari, tap the Share button and choose “Add to Home Screen”.',
    'Si no lo ves, está dentro del botón •••.': 'If you don’t see it, it’s inside the ••• button.', 'Entendido': 'Got it',

    // privacidad y términos
    'Política de privacidad': 'Privacy policy', 'Términos de uso': 'Terms of use',
    'Borrador de estructura. Debe redactarlo o revisarlo un profesional antes de publicar la app.': 'Draft outline. A professional must write or review it before the app is published.',
    '1. Qué datos guardamos': '1. What data we store',
    'Tu nombre, correo, foto (opcional) y la información financiera que registras: cuentas, movimientos, pagos, cuentas por cobrar y facturas adjuntas.': 'Your name, email, photo (optional) and the financial information you record: accounts, transactions, bills, receivables and attached receipts.',
    '2. Para qué los usamos': '2. What we use it for',
    'Solo para darte el servicio. No vendemos ni compartimos tus datos con fines publicitarios.': 'Only to provide the service. We don’t sell or share your data for advertising.',
    '3. Dónde se guardan': '3. Where it’s stored',
    'En servidores del proveedor de la app, cifrados en tránsito y en reposo.': 'On the app provider’s servers, encrypted in transit and at rest.',
    '4. Tus derechos': '4. Your rights',
    'Puedes descargar un respaldo o eliminar tu cuenta y todos tus datos desde Configuración.': 'You can download a backup or delete your account and all your data from Settings.',
    '5. Contacto': '5. Contact', '[Correo de contacto]': '[Contact email]',
    '1. El servicio': '1. The service',
    'Una herramienta para organizar tus finanzas personales. No es un banco ni da asesoría financiera.': 'A tool to organize your personal finances. It isn’t a bank and doesn’t give financial advice.',
    '2. Tu cuenta': '2. Your account',
    'Eres responsable de mantener tu contraseña segura y la información correcta.': 'You’re responsible for keeping your password safe and your information accurate.',
    '3. Uso aceptable': '3. Acceptable use', '[Condiciones]': '[Conditions]', '4. Cancelación': '4. Cancellation',
    'Puedes eliminar tu cuenta cuando quieras desde Configuración.': 'You can delete your account whenever you want from Settings.',
    '5. Cambios': '5. Changes', '[Cómo se notifican los cambios]': '[How changes are announced]'
    ,
    // rediseño: Inicio, Mis cuentas, Por pagar, análisis, apariencia y notificaciones
    'Pagos próximos': 'Upcoming payments', 'Ver todos →': 'See all →', 'Ver todo →': 'See all →', 'Gasto del mes': 'Spending this month',
    'Ver análisis de gastos →': 'See spending analysis →', 'Vence hoy': 'Due today', 'Vence mañana': 'Due tomorrow', 'Sin fecha': 'No date',
    'vas al ritmo': 'on pace', 'vas más rápido de lo previsto': 'faster than planned',
    'Pon un límite de gasto o crea una meta de ahorro para verlos aquí.': 'Set a spending limit or create a savings goal to see them here.',
    'Todavía no hay gastos este mes.': 'No spending this month yet.', 'Hoy': 'Today',
    'Análisis': 'Analysis', 'Hacia dónde se va tu dinero cada mes.': 'Where your money goes each month.', 'Gastaste': 'You spent',
    'Gasto más grande': 'Biggest expense', 'Ver detalle': 'See details', 'Promedio por día': 'Daily average', 'Lo que más pesa': 'Biggest share',
    'Cuando registres gastos, aquí verás cuánto gastaste y en qué.': 'When you record expenses, you’ll see here how much you spent and on what.',
    'Cuentas': 'Accounts', 'Tarjetas': 'Cards', 'Fecha de corte': 'Statement date', 'Fecha de pago': 'Payment date', 'Acepta dólares': 'Accepts dollars',
    'Sí': 'Yes', 'No': 'No', 'Últimos movimientos': 'Latest transactions', 'Ver todo en Historial →': 'See everything in History →',
    'Ya pagué este mes': 'I already paid this month', 'Tarjeta': 'Card', 'Pago hoy': 'Due today', 'Pago mañana': 'Due tomorrow',
    'Te falta pagar este mes': 'Still to pay this month', 'Te falta pagar': 'Still to pay', 'Pagados este mes': 'Paid this month',
    'Saltados este mes': 'Skipped this month', 'Más adelante': 'Later', 'Estás al día este mes.': 'You’re all caught up this month.',
    'Todavía no has registrado pagos este mes.': 'You haven’t recorded any payments this month yet.',
    'Cada pago recurrente dice cómo está este mes. Al empezar el mes siguiente vuelve solo a pendiente.': 'Each recurring payment shows where it stands this month. When the next month starts, it goes back to pending on its own.',
    'Marcado como pagado': 'Marked as paid', 'Saltar esta vez': 'Skip this time',
    'Según el sistema': 'Match system', 'Notificaciones': 'Notifications',
    'Te llega un aviso a este dispositivo el día que vence un pago o una tarjeta.': 'You get a notification on this device on the day a payment or card is due.',
    'Probar': 'Test', 'Primero instala la app en tu pantalla de inicio y ábrela desde ahí.': 'First add the app to your Home Screen and open it from there.',
    'Este dispositivo no permite notificaciones.': 'This device doesn’t allow notifications.',
    'Están bloqueadas. Actívalas en los ajustes del teléfono para Finanzas.': 'They’re blocked. Turn them on for Finanzas in your phone’s settings.',
    'Están bloqueadas. Permítelas para este sitio en los ajustes del navegador.': 'They’re blocked. Allow them for this site in your browser settings.',
    'No se activaron: hace falta tu permiso': 'Not turned on: your permission is needed', 'Listo: te aviso el día que vence cada pago': 'Done: I’ll let you know on the day each payment is due',
    'No se pudieron activar en este dispositivo': 'Couldn’t turn them on on this device', 'Avisos desactivados en este dispositivo': 'Notifications turned off on this device',
    'No se pudieron desactivar': 'Couldn’t turn them off', 'Así te llegarán los avisos': 'This is how notifications will look',
    'Falta pagar': 'Left to pay', 'Pago recurrente': 'Recurring payment', 'Próximo pago': 'Next payment', 'Últimos pagos': 'Recent payments', 'Vence': 'Due',
    'Eliges al pagar': 'You choose when paying', 'Te falta cobrar': 'Still owed to you', 'Pagos recibidos': 'Payments received', 'Desde': 'Since',
    'Ahorrado': 'Saved',
    'Todavía no lo he pagado.': 'I haven’t paid it yet.', 'registrarlo en mis cuentas': 'record it in my accounts', 'sin tocar mis cuentas': 'without touching my accounts', 'Se resta de tu cuenta o se suma a tu tarjeta y sale en el Historial.': 'It comes out of your account or is added to your card, and shows in History.', 'Solo lo marca como pagado. No crea gasto ni cambia tus balances.': 'It only marks it as paid. No expense is created and your balances don’t change.', 'Elige la cuenta o tarjeta con que lo pagaste. Se registra como gasto y sale en el Historial.': 'Choose the account or card you paid with. It’s recorded as an expense and shows in History.', 'Quedó pendiente; no se registró el pago': 'It stayed pending; the payment wasn’t recorded', 'Registrarlo en mis cuentas': 'Record it in my accounts', 'Lo marcaste como pagado pero no se registró en tus cuentas, por eso no sale en el Historial.': 'You marked it as paid but it wasn’t recorded in your accounts, so it doesn’t show in History.',
    'Tarjetas de débito': 'Debit cards', 'Tarjeta de débito': 'Debit card', 'Lo que pagues con ellas sale de esta cuenta.': 'Whatever you pay with them comes out of this account.', 'Agregar tarjeta de débito': 'Add debit card', 'Ej.: Débito digital': 'E.g.: Digital debit', 'Últimos 4': 'Last 4', 'Últimos 4 números': 'Last 4 digits', 'Quitar tarjeta': 'Remove card', 'Con tarjeta': 'With card', 'Débito': 'Debit', 'Los últimos números de la tarjeta son 4 dígitos.': 'The card’s last digits must be 4 numbers.',
    'Fijar arriba': 'Pin to top', 'Quitar de arriba': 'Unpin', 'Quedó arriba': 'Pinned to the top', 'Ya no está arriba': 'Unpinned',
    'Ya tienes 3 cuentas fijadas. Quita una primero.': 'You already have 3 pinned accounts. Unpin one first.',
    'Ya tienes 3 tarjetas fijadas. Quita una primero.': 'You already have 3 pinned cards. Unpin one first.',
    'Patrimonio': 'Net worth', 'Lo que tienes menos lo que debes': 'What you have minus what you owe', 'Tienes y debes': 'What you have and owe',
    'Deuda por tarjeta': 'Debt by card', 'Debes': 'You owe', 'en tarjetas': 'on cards', 'No debes nada en tarjetas.': 'You don’t owe anything on cards.',
    'La gráfica aparece cuando tengas movimientos de más de un mes.': 'The chart appears once you have transactions from more than one month.',
    'Patrimonio mes a mes': 'Net worth by month', 'Sin cuentas todavía': 'No accounts yet', 'Agrega tus cuentas y tarjetas para ver tu patrimonio.': 'Add your accounts and cards to see your net worth.',
    'Buscar movimientos': 'Search transactions', 'Borrar': 'Clear', 'Sin resultados': 'No results', '1 tarjeta': '1 card',
    'Pagos que vencen': 'Payments due', 'El día que vence un pago o una tarjeta.': 'On the day a payment or card is due.',
    'Al llegar al 80% de un límite y si te pasas.': 'When a limit reaches 80% and if you go over.', 'Avisos activados': 'Notifications on', 'Avisos desactivados': 'Notifications off',
    'Te llegan avisos a este dispositivo cuando vence un pago y cuando un presupuesto se acerca a su límite.': 'You get notifications on this device when a payment is due and when a budget gets close to its limit.',
    'Cada día': 'Each day', 'Más oscuro, más gasto': 'Darker means more spending', 'Menos': 'Less', 'Más': 'More', 'Últimos 6 meses': 'Last 6 months',
    'Sin gastos': 'No spending', 'Total': 'Total', 'Otras': 'Other', 'Gasto por categoría': 'Spending by category',
    'Ejemplo: Hoy vence Internet · RD$2,000': 'Example: Internet is due today · RD$2,000', 'No se pudo mostrar la prueba': 'Couldn’t show the test'
  };
  for (const [k, v] of Object.entries(MES)) { D[k] = v; D[k[0].toUpperCase() + k.slice(1)] = v; }
  for (const [k, v] of Object.entries(MES3)) D[k] = v;
  for (const [k, v] of Object.entries(DIA)) { D[k] = v; D[k[0].toUpperCase() + k.slice(1)] = v; }

  const NOMH = { movimientos: 'transactions', gastos: 'expenses', ingresos: 'income', transferencias: 'transfers' };
  const PER = { 'este mes': 'This month’s', 'este año': 'This year’s', 'esta semana': 'This week’s' };
  const ESTADO = { atrasado: 'overdue', hoy: 'today' };
  const TOT = { Ingresos: 'Income', Gastos: 'Expenses', Neto: 'Net', Transferencias: 'Transfers', Total: 'Total' };
  const pl = (n, uno, varios) => (+n === 1 ? uno : varios).replace('#', n);

  const POR = { mes: 'per month', quincena: 'per half-month', semana: 'per week' };
  const FRQ = { mensual: 'monthly', quincenal: 'twice-a-month', semanal: 'weekly' };
  /* "noviembre", "noviembre de 2025", "la quincena del 1 al 15 de diciembre", "la semana del 7 al 13 de diciembre" */
  function perEn(p) {
    let m = p.match(/^la (quincena|semana) del (.+)$/);
    if (m) { const r = x(m[2]); return m[1] === 'semana' ? 'week of ' + r : r; }
    m = p.match(/^(\S+) de (\d{4})$/); if (m) return mes(m[1]) + ' ' + m[2];
    return mes(p);
  }
  /* ---------- frases con datos variables (fechas, montos, nombres) ---------- */
  const P = [
    // rediseño
    [/^Débito •(\d{4})$/, 'Debit •$1'], [/^(\d+) tarjetas de débito$/, '$1 debit cards'], [/^Tarjeta de débito •(\d{4})$/, 'Debit card •$1'],
    [/^Dime si el del (\d\d\/\d\d\/\d\d) está pendiente o ya lo pagaste\.$/, 'Tell me if the one on $1 is pending or already paid.'],
    [/^Registrado en (.+) y en el Historial$/, 'Recorded in $1 and in History'],
    [/^Eliminar límite$/, 'Delete limit'], [/^Eliminar meta$/, 'Delete goal'],
    [/^Gastos del período · (\d+)$/, 'Spending this period · $1'], [/^Aportes · (\d+)$/, 'Contributions · $1'],
    [/^Te han pagado ((?:RD|US)\$[\d,.]+) de ((?:RD|US)\$[\d,.]+)$/, 'You’ve been paid $1 of $2'],
    [/^(\d+) resultados?( en todos los meses)?$/, (_, n, t) => pl(n, '# result', '# results') + (t ? ' across all months' : '')],
    [/^No hay movimientos con «(.+)»\.$/, 'No transactions match “$1”.'],
    [/^(\d+) tarjetas$/, '$1 cards'],
    [/^(\d+)% de tu deuda$/, '$1% of your debt'],
    [/^Mejoraste (−?-?(?:RD|US)\$[\d,.]+) desde (\S+)\.$/, (_, a, m) => 'You improved ' + a + ' since ' + mes(m) + '.'],
    [/^Tu patrimonio bajó (−?-?(?:RD|US)\$[\d,.]+) desde (\S+)\.$/, (_, a, m) => 'Your net worth dropped ' + a + ' since ' + mes(m) + '.'],
    [/^Desde (\S+), mejoraste (−?-?(?:RD|US)\$[\d,.]+)\.$/, (_, m, a) => 'Since ' + mes(m) + ', you improved ' + a + '.'],
    [/^Desde (\S+), tu patrimonio bajó (−?-?(?:RD|US)\$[\d,.]+)\.$/, (_, m, a) => 'Since ' + mes(m) + ', your net worth dropped ' + a + '.'],
    [/^Igual que en (\S+)\.$/, (_, m) => 'Same as in ' + mes(m) + '.'],
    [/^La deuda (bajó|subió) (−?-?(?:RD|US)\$[\d,.]+) desde (\S+)\.$/, (_, k, a, m) => 'Your debt went ' + (k === 'bajó' ? 'down ' : 'up ') + a + ' since ' + mes(m) + '.'],
    [/^(\S+): Tienes (−?-?(?:RD|US)\$[\d,.]+) · Debes (−?-?(?:RD|US)\$[\d,.]+)$/, (_, m, a, b) => mes(m) + ': You have ' + a + ' · You owe ' + b],
    [/^Tienes (−?-?(?:RD|US)\$[\d,.]+)$/, 'You have $1'], [/^Debes (−?-?(?:RD|US)\$[\d,.]+)$/, 'You owe $1'],
    [/^(\S+) va en curso$/, (_, m) => mes(m) + ' is still going'],
    [/^Promedio ((?:RD|US)\$[\d,.]+)$/, 'Average $1'],
    [/^(\d+)% del mes$/, '$1% of the month'],
    [new RegExp('^(' + Object.keys(MES3).join('|') + ')$', 'i'), m => MES3[m.toLowerCase()]],
    [/^(\d{1,2} \S+|\S+): ((?:RD|US)\$[\d,.]+|Sin gastos)$/, (_, a, b) => x(a) + ': ' + (b === 'Sin gastos' ? 'No spending' : b)],
    [new RegExp('^' + RD + ' (\\d{2}/\\d{2}/\\d{2})$', 'i'), (_, d, f) => dia(d) + ' ' + f],
    [new RegExp('^(\\d{1,2}) (' + Object.keys(MES3).join('|') + ')$', 'i'), (_, n, m) => MES3[m.toLowerCase()] + ' ' + n],
    [/^Vence el (\S+)$/, 'Due $1'],
    [/^Tarjeta · vence (hoy|mañana)$/, (_, k) => 'Card · due ' + (k === 'hoy' ? 'today' : 'tomorrow')],
    [/^((?:−)?(?:RD|US)\$[\d,.]+) por encima del límite$/, '$1 over the limit'],
    [/^((?:RD|US)\$[\d,.]+) (menos|más) que en (\S+)( a esta fecha)?$/, (_, a, k, m, f) => a + (k === 'menos' ? ' less' : ' more') + ' than in ' + mes(m) + (f ? ' by this date' : '')],
    [/^Lo mismo que en (\S+)( a esta fecha)?$/, (_, m, f) => 'The same as in ' + mes(m) + (f ? ' by this date' : '')],
    [/^Sin gastos de (\S+) para comparar$/, (_, m) => 'No spending in ' + mes(m) + ' to compare'],
    [/^Sin gastos en (\S+)$/, (_, m) => 'No spending in ' + mes(m)],
    [/^Gasto acumulado de (\S+) comparado con (\S+)$/, (_, a, b) => 'Running spending for ' + mes(a) + ' compared with ' + mes(b)],
    [/^con el (\d+)% de tus gastos\.$/, 'with $1% of your spending.'],
    [/^(\d+) categorías?$/, (_, n) => pl(n, '# category', '# categories')],
    [/^Y (\d+) más en Por pagar\.$/, '+$1 more in Bills.'],
    [/^Pago en (\d+) días$/, 'Due in $1 days'],
    [/^día (\d+)$/, 'day $1'], [/^Día (\d+)$/, 'Day $1'],
    [/^de ((?:RD|US)\$[\d,.]+)$/, 'of $1'],
    [/^Usado (\d+)% del límite$/, '$1% of the limit used'],
    [/^Abrir (.+)$/, 'Open $1'],
    [/^Pagado el (\S+)$/, 'Paid on $1'],
    [/^vuelve el (\S+)$/, 'back on $1'],
    [/^Faltan ((?:RD|US)\$[\d,.]+) de ((?:RD|US)\$[\d,.]+)$/, '$1 of $2 left'],
    [/^Ya pagaste (.+) este mes\.$/, (_, a) => 'You’ve paid ' + a.replace(/ y /g, ' and ') + ' this month.'],
    [/^y ((?:RD|US)\$.+)$/, (_, a) => 'and ' + a.replace(/ y /g, ' and ')],
    [/^((?:RD|US)\$[\d,.]+)( y (?:RD|US)\$[\d,.]+)+$/, a => a.replace(/ y /g, ' and ')],
    [/^Apariencia: (.+)$/, (_, m) => 'Appearance: ' + x(m)],
    // presupuesto y metas
    [/^((?:−)?(?:RD|US)\$[\d,.]+) de ((?:RD|US)\$[\d,.]+)$/, '$1 of $2'],
    [/^Gastado ((?:RD|US)\$[\d,.]+) de ((?:RD|US)\$[\d,.]+)$/, 'Spent $1 of $2'],
    [/^Quedan ((?:RD|US)\$[\d,.]+)$/, '$1 left'],
    [/^Te pasaste por ((?:RD|US)\$[\d,.]+)$/, 'Over by $1'],
    [/^Ahorrado ((?:RD|US)\$[\d,.]+)$/, 'Saved $1'],
    [/^Faltan (\d+) días$/, (_, n) => pl(n, '# day left', '# days left')],
    [/^toca en (\d+) días$/, 'due in $1 days'],
    [/^Llevas el (\d+)% de tu límite total$/, 'You’ve used $1% of your total limit'],
    [/^Llevas el (\d+)% de (.+)$/, (_, n, c) => 'You’ve used ' + n + '% of ' + x(c)],
    [/^Te pasaste de tu límite total$/, 'You went over your total limit'],
    [/^Te pasaste de (.+)$/, (_, c) => 'You went over ' + x(c)],
    [/^Aporte a (.+)$/, 'Contribution to $1'],
    [/^Aportar a (.+)$/, 'Contribute to $1'],
    [/^Pagar tarjeta (.+)$/, 'Pay card $1'],
    [/^Saltar este aporte a (.+)$/, 'Skip this contribution to $1'],
    [/^Próximo aporte (\S+)$/, 'Next contribution $1'],
    [/^Próximo aporte: (\S+)\.(?: Aporte sugerido: (.+) por (mes|quincena|semana)\.)?$/, (_, f, m, p) => 'Next contribution: ' + f + '.' + (m ? ' Suggested contribution: ' + m + ' ' + POR[p] + '.' : '')],
    [/^Aportas los días 15 y el último día de cada mes\. Próximo aporte: (\S+)\.(?: Aporte sugerido: (.+) por quincena\.)?$/, (_, f, m) => 'You contribute on the 15th and the last day of each month. Next contribution: ' + f + '.' + (m ? ' Suggested contribution: ' + m + ' per half-month.' : '')],
    [/^✓ Aportado · próximo (.+)$/, '✓ Contributed · next $1'],
    [/^Saltado · próximo (.+)$/, 'Skipped · next $1'],
    [/^Aporte sugerido: (.+) por (mes|quincena|semana)$/, (_, m, p) => 'Suggested contribution: ' + m + ' ' + POR[p]],
    [/^Al ritmo actual llegas el (.+)$/, 'At this pace you’ll get there on $1'],
    [/^Vas atrasada: necesitas (.+) por (mes|quincena|semana)$/, (_, m, p) => 'You’re behind: you need ' + m + ' ' + POR[p]],
    [/^Meta de (.+) para el (.+)$/, 'Goal of $1 by $2'],
    [/^Aporte fijo de (.+) por (mes|quincena|semana)$/, (_, m, p) => 'Fixed contribution of ' + m + ' ' + POR[p]],
    [/^Día (\d+) de cada mes$/, 'Day $1 of each month'],
    [/^Cada (lunes|martes|miércoles|jueves|viernes|sábado|domingo)$/, (_, d) => 'Every ' + dia(d)],
    [/^Sobrante de (.+)$/, (_, p) => 'Leftover from ' + perEn(p)],
    [/^del presupuesto de (.+)\.$/, (_, p) => 'left over from the ' + perEn(p) + ' budget.'],
    [/^(\d+) al (\d+) de (\S+)$/, (_, a, b, m) => mes(m) + ' ' + a + '–' + b],
    [/^(\d+) de (\S+) al (\d+) de (\S+)$/, (_, a, m1, b, m2) => mes(m1) + ' ' + a + ' – ' + mes(m2) + ' ' + b],
    [/^Ya tienes un límite total (mensual|quincenal|semanal) en (RD\$|US\$)\.$/, (_, f, c) => 'You already have a ' + FRQ[f] + ' total limit in ' + c + '.'],
    [/^Ya tienes un límite (mensual|quincenal|semanal) en (RD\$|US\$) para esa categoría\.$/, (_, f, c) => 'You already have a ' + FRQ[f] + ' limit in ' + c + ' for that category.'],
    [/^(Del 1 al último día del mes\.|Del 1 al 15 y del 16 al último día del mes\.|De lunes a domingo\.) Cuentan solo los gastos en (pesos|dólares); las transferencias y los pagos de tarjeta no cuentan\.$/, (_, a, m) => D[a] + ' Only expenses in ' + (m === 'pesos' ? 'pesos' : 'dollars') + ' count; transfers and card payments don’t.'],
    [/^¿Eliminar el límite “(.+)”\?$/, (_, n) => 'Delete the limit “' + x(n) + '”?'],
    [/^Sus (\d+) aportes se quedan en el Historial como transferencias normales\.$/, (_, n) => pl(n, 'Its # contribution stays', 'Its # contributions stay') + ' in History as regular transfers.'],
    [/^Pago registrado · deuda: (.+)$/, 'Payment recorded · debt: $1'],
    [/^Aporte registrado · próximo: (.+)$/, 'Contribution recorded · next: $1'],
    [/^Aporte registrado · (.+)$/, 'Contribution recorded · $1'],
    [/^¡Meta cumplida! · (.+)$/, 'Goal reached! · $1'],
    [new RegExp('^' + RD + ', (\\d{1,2}) de ' + RM + ' de (\\d{4})$', 'i'), (_, d, n, m, y) => dia(d) + ', ' + mes(m) + ' ' + n + ', ' + y],
    [new RegExp('^(\\d{1,2}) de ' + RM + '(?: de (\\d{4}))?$', 'i'), (_, n, m, y) => mes(m) + ' ' + n + (y ? ', ' + y : '')],
    [new RegExp('^' + RM + ' (\\d{4})$', 'i'), (_, m, y) => mes(m) + ' ' + y],
    [/^(\d{2}\/\d{2}\/\d{2}),? (\d{1,2}:\d{2})[\s  ]*([ap])\.?[\s  ]*m\.?$/i, (_, f, h, ap) => f + ' ' + h + ' ' + ap.toUpperCase() + 'M'],
    [new RegExp('^Ingresos de ' + RM + '$', 'i'), (_, m) => mes(m) + ' income'],
    [new RegExp('^Gastos de ' + RM + '$', 'i'), (_, m) => mes(m) + ' expenses'],
    [/^vence en (\d+) días$/, (_, n) => 'due in ' + n + ' days'],
    [/^día (\d+)$/, 'day $1'],
    [/^Corte día (\d+)$/, 'Statement day $1'],
    [/^Pago día (\d+)$/, 'Due day $1'],
    [/^Todo en orden\. No tienes pagos en los próximos (\d+) días\.$/, 'All good. You have no payments due in the next $1 days.'],
    [/^Registrar movimiento en (.+)$/, 'Add transaction to $1'],
    [/^Registrar pago de (.+)$/, 'Record payment from $1'],
    [/^Ver factura de (.*)$/, 'View receipt for $1'],
    [/^Saltar este pago de (.+)$/, 'Skip this payment of $1'],
    [/^Pago de (.+)$/, 'Payment: $1'],
    [/^Préstamo a (.+)$/, 'Loan to $1'],
    [/^Editar (.+)$/, 'Edit $1'],
    [/^Eliminar (.+)$/, 'Delete $1'],
    [/^Ver (.+)$/, 'View $1'],
    [/^Pagar (.+)$/, 'Pay $1'],
    [/^✓ Pago del (\S+) hecho$/, '✓ Payment for $1 done'],
    [/^Disponible (.+)$/, 'Available $1'],
    [/^Ya hice el pago que vence el ?(.*)$/, (_, f) => 'I already made the payment due ' + f],
    [/^(.+?)(?: · vence (\S+))?\. Revisa el monto y guarda\.$/s, (_, n, f) => n + (f ? ' · due ' + f : '') + '. Check the amount and save.'],
    [/^Monto que llega a (.+)$/, 'Amount received in $1'],
    [/^llegó (.+)$/, 'received $1'],
    [/^Llegó (.+)$/, 'Received $1'],
    [/^(.+) en transferencias$/, '$1 in transfers'],
    [/^Descargar (.+) en (Excel|PDF)$/, (_, m, f) => 'Download ' + x(m) + ' as ' + f],
    [/^No hay (movimientos|gastos|ingresos|transferencias) con los filtros elegidos\.$/, (_, k) => 'There are no ' + NOMH[k] + ' with the selected filters.'],
    [/^Aún no hay (movimientos|gastos|ingresos|transferencias)$/, (_, k) => 'No ' + NOMH[k] + ' yet'],
    [/^Cuenta: (.+)$/, 'Account: $1'],
    [/^Categoría: (.+)$/, (_, c) => 'Category: ' + x(c)],
    [/^Cargo de (.+)$/, 'Charge of $1'],
    [/^Generado el (.+)$/, 'Generated on $1'],
    [/^(Ingresos|Gastos|Neto|Transferencias|Total) \((RD\$|US\$)\)$/, (_, k, s) => TOT[k] + ' (' + s + ')'],
    [/^(\d+) registros?$/, (_, n) => pl(n, '# record', '# records')],
    [/^Página (\d+) de (\d+)$/, 'Page $1 of $2'],
    [/^(\d+) movimientos$/, '$1 transactions'],
    [/^Nueva categoría de (gasto|ingreso)$/, (_, k) => 'New ' + (k === 'gasto' ? 'expense' : 'income') + ' category'],
    [/^No tienes categorías de (gastos|ingresos) todavía\.$/, (_, k) => 'You don’t have any ' + (k === 'gastos' ? 'expense' : 'income') + ' categories yet.'],
    [/^de ((?:RD|US)\$.+)$/, 'of $1'],
    [/^desde (.+)$/, 'from $1'],
    [/^en (.+)$/, 'into $1'],
    [/^Ya te pagaron (.+); el monto no puede ser menor\.$/, 'You’ve already been paid $1; the amount can’t be lower.'],
    [/^Es más de lo pendiente \((.+)\)\.$/, 'That’s more than what’s outstanding ($1).'],
    [/^faltan (.+)$/, '$1 left'],
    [/^Sí, de (.+)$/, 'Yes, from $1'],
    [/^No tienes cuentas en (dólares|pesos)$/, (_, k) => 'You don’t have any accounts in ' + (k === 'dólares' ? 'dollars' : 'pesos')],
    [/^Atrasado (\d+) días?$/, (_, n) => pl(n, '# day overdue', '# days overdue')],
    [/^Próximo pago: (\S+)(?: \((atrasado|hoy)\))?$/, (_, f, e) => 'Next payment: ' + f + (e ? ' (' + ESTADO[e] + ')' : '')],
    [/^próximo pago: (.+)$/, 'next payment: $1'],
    [/^Próximos (\d+) días$/, 'Next $1 days'],
    [/^próximo: (.+)$/, 'next: $1'],
    [/^próximo (.+)$/, 'next $1'],
    [/^Próximo (.+)$/, 'Next $1'],
    [/^El de (este mes|este año|esta semana) toca hoy \((.+)\)\. ¿Ya lo pagaste\?$/, (_, p, f) => PER[p] + ' is due today (' + f + '). Have you paid it?'],
    [/^El de (este mes|este año|esta semana) tocaba el (.+)\. ¿Ya lo pagaste\?$/, (_, p, f) => PER[p] + ' was due on ' + f + '. Have you paid it?'],
    [/^Dime si ya pagaste el del (.+)\.$/, 'Tell me whether you already paid the one on $1.'],
    [/^Toca el (.+)$/, 'Due on $1'],
    [/^Vence el (.+)$/, 'Due $1'],
    [/^Monto en (dólares|pesos)$/, (_, k) => 'Amount in ' + (k === 'dólares' ? 'dollars' : 'pesos')],
    [/^tasa (.+)$/, 'rate $1'],
    [/^Tasa: (.+) por US\$$/, 'Rate: $1 per US$'],
    [/^(\d+) días antes$/, '$1 days before'],
    [/^Avisos (\d+) días antes$/, 'Reminders $1 days before'],
    [/^Activo en este dispositivo: se pide al abrir la app( y tras 5 minutos sin uso)?\.$/, (_, t) => 'On for this device: asked when opening the app' + (t ? ' and after 5 minutes of inactivity' : '') + '.'],
    [/^Hola, (.+)$/, 'Hi, $1'],
    [/^Reenviar en (\d+) s$/, 'Resend in $1 s'],
    [/^PIN incorrecto\. Te quedan (\d+) intentos\.$/, (_, n) => 'Wrong PIN. You have ' + pl(n, '# attempt', '# attempts') + ' left.'],
    [/^Dígito (\d)$/, 'Digit $1'],
    [/^Algo salió mal(?: \((.+)\))?\. Inténtalo de nuevo\.$/, (_, c) => 'Something went wrong' + (c ? ' (' + c + ')' : '') + '. Try again.'],
    [/^Listo, (.+)$/, 'All set, $1'],
    [/^Escribe cuánto llegó a (.+)\.$/, 'Enter how much arrived in $1.'],
    [/^¿Eliminar “([\s\S]+)”\?$/, 'Delete “$1”?'],
    [/^Sus (\d+) pagos registrados se quedan en el Historial como gastos normales\.$/, (_, n) => pl(n, 'Its # recorded payment stays', 'Its # recorded payments stay') + ' in History as regular expenses.'],
    [/^Se devolverán (.+) a la cuenta de origen\.$/, '$1 will be returned to the source account.'],
    [/^Se quitarán (.+) de la cuenta donde entró y volverán a quedar pendientes\.$/, '$1 will be removed from the account it went into and will be outstanding again.'],
    [/^¿Eliminar la cuenta por cobrar de “(.+)”\?$/, 'Delete the receivable from “$1”?'],
    [/^También se eliminarán sus (\d+) movimientos y se ajustarán los balances de tus cuentas\.$/, (_, n) => pl(n, 'Its # transaction', 'Its # transactions') + ' will also be deleted and your account balances adjusted.'],
    [/^Sus (\d+) movimientos se quedarán sin categoría\. Los montos y balances no cambian\.$/, (_, n) => pl(n, 'Its # transaction', 'Its # transactions') + ' will be left uncategorized. Amounts and balances don’t change.'],
    [/^“([\s\S]*)” por (.+?)\. (Los balances de las dos cuentas se ajustarán|El balance de la cuenta se ajustará)\.$/, (_, d, m, b) => '“' + d + '” for ' + m + '. ' + (b.startsWith('Los') ? 'The balances of both accounts will be adjusted.' : 'The account balance will be adjusted.')],
    [/^¿Eliminar (la cuenta|la tarjeta) “([\s\S]+)”\?$/, (_, k, n) => 'Delete the ' + (k === 'la cuenta' ? 'account' : 'card') + ' “' + n + '”?'],
    [/^También se eliminarán sus (\d+) movimientos\. Esto no se puede deshacer\.$/, (_, n) => pl(n, 'Its # transaction', 'Its # transactions') + ' will also be deleted. This can’t be undone.'],
    [/^Se agregarán (\d+) cuentas, (\d+) movimientos, (\d+) pagos y (\d+) cuentas por cobrar\. Lo que ya exista con el mismo identificador se reemplaza\. Las facturas no vienen en el respaldo\.$/, '$1 accounts, $2 transactions, $3 bills and $4 receivables will be added. Anything that already exists with the same ID is replaced. Receipts aren’t included in the backup.'],
    [/^Listo: se importaron (\d+) registros$/, 'Done: $1 records imported'],
    [/^Respaldo Finanzas emmymc - (.+)$/, 'Finanzas emmymc backup - $1'],
    [/^Finanzas emmymc - (.+) - (.+)$/, (_, a, b) => 'Finanzas emmymc - ' + x(a) + ' - ' + x(b)]
  ];

  /* ---------- motor de traducción ---------- */
  const tieneLetras = s => /[a-záéíóúñü]/i.test(s.replace(/RD\$|US\$|PDF|KB|MB/g, ''));
  const misses = new Set();
  function core(c) {
    if (Object.prototype.hasOwnProperty.call(D, c)) return D[c];
    for (const [re, f] of P) { const m = c.match(re); if (m) return typeof f === 'function' ? f(...m) : c.replace(re, f); }
    if (c.includes(' · ')) {
      let alguno = false;
      const r = c.split(' · ').map(p => { const q = core(p.trim()); if (q != null) { alguno = true; return q; } return p; });
      if (alguno) return r.join(' · ');
    }
    return null;
  }
  function x(s) { const r = core(s); return r == null ? s : r; }
  /* traduce un texto conservando espacios y separadores de los extremos */
  function traducir(s) {
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), c = m[2];
    if (!c || !tieneLetras(c)) return s;
    let r = core(c);
    if (r == null) {
      const p = c.match(/^([\s·→←:,]*)([\s\S]*?)([\s·→←:,]*)$/);
      if (p && p[2] && p[2] !== c) { const q = core(p[2]); if (q != null) r = p[1] + q + p[3]; }
    }
    if (r == null) { if (misses.size < 500) misses.add(c); return s; }
    return m[1] + r + m[3];
  }
  function t(s) { if (lang !== 'en' || s == null) return s; return traducir(String(s)); }

  /* ---------- traducción de la pantalla ---------- */
  const SALTAR = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'NOSCRIPT', 'TITLE']);
  const ATRS = ['placeholder', 'aria-label', 'title', 'alt', 'label'];
  const textos = new WeakMap();   // nodo de texto -> {es, en}
  const atrs = new WeakMap();     // elemento -> {atributo: {es, en}}
  let todos = new Set();          // nodos traducidos, para volver al español
  const CONTEXTO = [['button.ver', { 'Ver': 'Show' }]]; // palabras que cambian según dónde están

  function nodoTexto(n) {
    const p = n.parentNode;
    if (!p || p.nodeType !== 1 || SALTAR.has(p.nodeName) || p.closest('[data-no-i18n]')) return;
    const o = textos.get(n), v = n.data;
    if (o && v === o.en) return;                     // lo escribimos nosotros
    if (lang !== 'en') { if (o) textos.delete(n); return; }
    let en = null;
    for (const [sel, mapa] of CONTEXTO) if (p.matches(sel) && mapa[v.trim()]) en = v.replace(v.trim(), mapa[v.trim()]);
    if (en == null) en = traducir(v);
    if (en === v) { if (o) textos.delete(n); return; }
    if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', v); // el valor sigue en español
    textos.set(n, { es: v, en }); todos.add(n); n.data = en;
  }
  function atributo(el, a) {
    const v = el.getAttribute(a); if (v == null) return;
    let m = atrs.get(el); const o = m && m[a];
    if (o && v === o.en) return;
    if (lang !== 'en') { if (o) delete m[a]; return; }
    const en = traducir(v);
    if (en === v) { if (o) delete m[a]; return; }
    if (!m) { m = {}; atrs.set(el, m); }
    m[a] = { es: v, en }; todos.add(el); el.setAttribute(a, en);
  }
  function recorrer(raiz) {
    if (!raiz) return;
    if (raiz.nodeType === 3) return nodoTexto(raiz);
    if (raiz.nodeType !== 1 && raiz.nodeType !== 9 && raiz.nodeType !== 11) return;
    if (raiz.nodeType === 1 && SALTAR.has(raiz.nodeName)) return;
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) nodoTexto(n);
    const els = raiz.querySelectorAll ? raiz.querySelectorAll('[placeholder],[aria-label],[title],[alt],optgroup[label]') : [];
    if (raiz.nodeType === 1) ATRS.forEach(a => { if (raiz.hasAttribute(a) && (a !== 'label' || raiz.nodeName === 'OPTGROUP')) atributo(raiz, a); });
    els.forEach(el => ATRS.forEach(a => { if (el.hasAttribute(a) && (a !== 'label' || el.nodeName === 'OPTGROUP')) atributo(el, a); }));
  }
  const obs = new MutationObserver(rs => {
    if (lang !== 'en') return;
    for (const r of rs) {
      if (r.type === 'characterData') nodoTexto(r.target);
      else if (r.type === 'attributes') { if (r.attributeName !== 'label' || r.target.nodeName === 'OPTGROUP') atributo(r.target, r.attributeName); }
      else r.addedNodes.forEach(recorrer);
    }
  });
  obs.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATRS });

  function volverAlEspanol() {
    for (const n of todos) {
      if (n.nodeType === 3) { const o = textos.get(n); if (o && n.data === o.en) n.data = o.es; textos.delete(n); }
      else { const m = atrs.get(n); if (m) for (const a in m) if (n.getAttribute(a) === m[a].en) n.setAttribute(a, m[a].es); atrs.delete(n); }
    }
    todos = new Set();
  }
  /* los correos de Firebase (verificación, recuperar contraseña) salen en el idioma elegido */
  function idiomaCorreos() { try { if (window.firebase && firebase.apps && firebase.apps.length) firebase.auth().languageCode = lang; } catch (e) {} }

  function elegir(l) {
    if (l !== 'es' && l !== 'en') return;
    try { localStorage.setItem(CLAVE, l); } catch (e) {}
    if (l === lang) return marcar();
    lang = l; document.documentElement.lang = l;
    obs.takeRecords();
    if (l === 'es') volverAlEspanol(); else recorrer(document.documentElement);
    obs.takeRecords();
    idiomaCorreos(); marcar();
    window.dispatchEvent(new CustomEvent('idioma', { detail: l }));
  }
  function marcar() { document.querySelectorAll('[data-idioma]').forEach(b => { const on = b.dataset.idioma === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); }
  /* selector Español / English: los nombres de cada idioma no se traducen */
  function selector(extra) {
    return '<div class="seg nseg idioma-seg" role="group" aria-label="Idioma"' + (extra ? ' ' + extra : '') + ' data-no-i18n>' +
      [['es', 'Español'], ['en', 'English']].map(([k, n]) => '<button type="button" data-idioma="' + k + '" lang="' + k + '" class="' + (lang === k ? 'on' : '') + '" aria-pressed="' + (lang === k) + '">' + n + '</button>').join('') + '</div>';
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-idioma]'); if (b) { e.preventDefault(); elegir(b.dataset.idioma); } });
  document.addEventListener('DOMContentLoaded', () => { if (lang === 'en') recorrer(document.documentElement); idiomaCorreos(); });

  window.I18N = {
    get lang() { return lang; },
    t, elegir, selector, misses,
    locale: () => (lang === 'en' ? 'en-US' : 'es-DO')
  };
})();
