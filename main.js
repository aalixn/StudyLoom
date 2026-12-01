// Studyloom: the Electron main process. Opens the player window and passes its state to the page.
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.setAppUserModelId('com.aalian.studyloom'); // lets break and focus notifications show on Windows
function createWindow() {
  const win = new BrowserWindow({
    width: 1200, height: 760, minWidth: 640, minHeight: 420, backgroundColor: '#000000', title: 'Studyloom',
    icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true,
    webPreferences: { backgroundThrottling: false, contextIsolation: true, sandbox: true, preload: path.join(__dirname, 'preload.js') },
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  // backgroundThrottling is off so the music keeps scheduling smoothly, but that also stops the page from ever
  // seeing itself as hidden. Tell it ourselves, so it stops drawing while minimised or hidden (battery).
  const sendState = () => { if (!win.isDestroyed()) win.webContents.send('window-state', { hidden: win.isMinimized() || !win.isVisible(), focused: win.isFocused() }); };
  for (const ev of ['minimize', 'restore', 'hide', 'show', 'focus', 'blur']) win.on(ev, sendState);
  win.webContents.on('did-finish-load', sendState);
  win.webContents.on('before-input-event', (e, input) => { if (input.key === 'F11' && input.type === 'keyDown') win.setFullScreen(!win.isFullScreen()); });
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
