// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  // openWindow: () => ipcRenderer.send("open-window"),
  openApp: (appName) => ipcRenderer.send("open-app", appName)
});

