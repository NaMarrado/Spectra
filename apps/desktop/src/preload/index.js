const { contextBridge, ipcRenderer } = require('electron')

const progressListeners = []

contextBridge.exposeInMainWorld('spectra', {
  platform: process.platform,
  file: {
    save: (filePath, data) => ipcRenderer.invoke('file:save', filePath, data),
    saveAs: (data) => ipcRenderer.invoke('file:save-as', data),
    open: () => ipcRenderer.invoke('file:open'),
  },
  workspace: {
    onCreate: (cb) => {
      const listener = (_event, name) => cb(name)
      ipcRenderer.on('workspace:create', listener)
      return () => ipcRenderer.off('workspace:create', listener)
    },
    onSwitch: (cb) => {
      const listener = (_event, index) => cb(index)
      ipcRenderer.on('workspace:switch', listener)
      return () => ipcRenderer.off('workspace:switch', listener)
    },
  },
  graph: {
    load: (graphData) => ipcRenderer.invoke('graph:load', graphData),
    onLoad: (cb) => {
      ipcRenderer.on('graph:load-data', (_event, data) => cb(data))
      return () => ipcRenderer.removeListener('graph:load-data', cb)
    },
  },
  simulation: {
    runNode: (payload) => ipcRenderer.invoke('simulation:run-node', payload),
    runGraph: (data) => ipcRenderer.invoke('simulation:run-graph', data),
    ping: () => ipcRenderer.invoke('simulation:ping'),
    status: () => ipcRenderer.invoke('simulation:status'),
    onProgress: (cb) => {
      progressListeners.push(cb)
      return () => { const i = progressListeners.indexOf(cb); if (i >= 0) progressListeners.splice(i, 1) }
    },
    loadDomain: (domain) => ipcRenderer.invoke('simulation:load-domain', domain),
    restartEngine: () => ipcRenderer.invoke('simulation:restart'),
    onPythonReady: (cb) => {
      ipcRenderer.on('python:ready', cb)
      return () => ipcRenderer.removeListener('python:ready', cb)
    },
  },
})

ipcRenderer.on('simulation:progress', (_event, data) => {
  progressListeners.forEach((cb) => cb(data))
})
