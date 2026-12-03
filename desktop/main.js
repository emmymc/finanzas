// Finanzas para computadora: abre la app publicada en su propia ventana.
// Cada cambio que se sube a la web llega solo; no hace falta reinstalar.
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

const URL_APP = process.env.FINANZAS_URL || 'https://emmymc.github.io/finanzas/';
const BASE = new URL('./', URL_APP).href;
const esApp = u => u.startsWith(BASE);
const esWeb = u => /^https?:\/\//i.test(u);
const en = () => !app.getLocale().toLowerCase().startsWith('es');

let win = null;
if (!app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

function crear() {
  win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 380, minHeight: 560,
    title: 'Finanzas', backgroundColor: '#141619', show: false, autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: true }
  });
  const wc = win.webContents, mostrar = () => { if (win && !win.isVisible()) win.show(); };
  win.once('ready-to-show', mostrar); wc.on('did-finish-load', mostrar); setTimeout(mostrar, 4000);
  // ventanas nuevas: facturas (blob) se abren aquí; enlaces de otros sitios, en el navegador
  wc.setWindowOpenHandler(({ url }) => {
    if (url === 'about:blank' || url.startsWith('blob:')) return { action: 'allow', overrideBrowserWindowOptions: { autoHideMenuBar: true, icon: path.join(__dirname, 'icon.png') } };
    if (esWeb(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  wc.on('will-navigate', (e, url) => {
    if (esApp(url) || url.startsWith('file:')) return;
    e.preventDefault();
    if (esWeb(url)) shell.openExternal(url);
  });
  // sin internet la primera vez: pantalla para reintentar (después la app funciona desde su caché)
  wc.on('did-fail-load', (e, codigo, desc, url, principal) => {
    if (principal && codigo !== -3) win.loadFile(path.join(__dirname, 'sin-conexion.html'), { query: { u: URL_APP, en: en() ? '1' : '' } });
  });
  win.loadURL(URL_APP);
  win.on('closed', () => { win = null; });
}

function menu() {
  const mac = process.platform === 'darwin', t = (es, ing) => (en() ? ing : es);
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(mac ? [{ role: 'appMenu' }] : []),
    { label: t('Archivo', 'File'), submenu: [mac ? { role: 'close', label: t('Cerrar ventana', 'Close window') } : { role: 'quit', label: t('Salir', 'Quit') }] },
    { role: 'editMenu', label: t('Edición', 'Edit') },
    { label: t('Ver', 'View'), submenu: [
      { role: 'reload', label: t('Recargar', 'Reload') },
      { type: 'separator' },
      { role: 'resetZoom', label: t('Tamaño real', 'Actual size') },
      { role: 'zoomIn', label: t('Acercar', 'Zoom in') },
      { role: 'zoomOut', label: t('Alejar', 'Zoom out') },
      { type: 'separator' },
      { role: 'togglefullscreen', label: t('Pantalla completa', 'Full screen') }
    ] },
    { role: 'windowMenu', label: t('Ventana', 'Window') }
  ]));
}

app.whenReady().then(() => {
  menu(); crear();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) crear(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
