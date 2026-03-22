const { contextBridge } = require('electron')

contextBridge.exposeInMainWorld('spectra', {
  platform: process.platform,
})
