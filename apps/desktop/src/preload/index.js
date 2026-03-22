const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('spectra', {
  platform: process.platform,
  file: {
    save: (filePath, data) => ipcRenderer.invoke('file:save', filePath, data),
    saveAs: (data) => ipcRenderer.invoke('file:save-as', data),
    open: () => ipcRenderer.invoke('file:open'),
  },
})
