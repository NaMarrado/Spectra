import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('spectra', {
  platform: process.platform,
  versions: {
    node: process.versions.node,
    electron: process.versions.electron,
  },
  send: (channel: string, ...args: unknown[]) => {
    const allowedChannels = ['file:open', 'file:save', 'file:save-as', 'theme:set']
    if (allowedChannels.includes(channel)) {
      ipcRenderer.send(channel, ...args)
    }
  },
  on: (channel: string, callback: (...args: unknown[]) => void) => {
    const allowedChannels = ['file:opened', 'file:saved']
    if (allowedChannels.includes(channel)) {
      ipcRenderer.on(channel, (_event, ...args) => callback(...args))
    }
  },
})
