const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
let win;
if (!app.requestSingleInstanceLock()) app.quit();
function create() {
  win = new BrowserWindow({
    width: 1280, height: 820, minWidth: 420, minHeight: 600,
    backgroundColor: '#030506', title: 'Impulso Web | Finanzas', autoHideMenuBar: true,
    icon: path.join(__dirname, '../www/icons/icon-512.png'),
    webPreferences: { autoplayPolicy: 'no-user-gesture-required', contextIsolation: true, sandbox: true }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, '../www/index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
