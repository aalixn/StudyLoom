// Studyloom preload script: passes the window's state (minimised / hidden / focused) from the app to the page,
// so the picture can stop drawing when nobody can see it.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('studyloomApp', {
  onWindowState: (cb) => ipcRenderer.on('window-state', (_e, st) => cb(st)),
});
