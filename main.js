const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

if (!app.requestSingleInstanceLock()) app.quit();

function create() {
  Menu.setApplicationMenu(null);
  const w = new BrowserWindow({
    width: 1100, height: 820, minWidth: 360, minHeight: 420,
    backgroundColor: '#2b2a27', title: 'Typewriter',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  w.loadFile('index.html');
  w.webContents.on('before-input-event', (e, i) => {      // F11 = fullscreen
    if (i.type === 'keyDown' && i.key === 'F11') { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); }
  });
  w.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
}
app.whenReady().then(create);
app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
app.on('window-all-closed', () => app.quit());
