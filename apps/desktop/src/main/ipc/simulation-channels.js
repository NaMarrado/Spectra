const { ipcMain } = require('electron')
const crypto = require('crypto')
const { sendAndWait, isRunning, setOnMessage } = require('../python/spawner')

function registerSimulationChannels(mainWindow) {
  setOnMessage((msg) => {
    if (msg.type === 'progress') {
      mainWindow.webContents.send('simulation:progress', msg)
    }
  })

  ipcMain.handle('simulation:run-node', async (_event, payload) => {
    if (!isRunning()) {
      return { type: 'error', payload: { message: 'Python not connected' } }
    }

    const id = crypto.randomUUID()
    const msg = { id, type: 'execute_node', payload }

    try {
      const result = await sendAndWait(msg, (progress) => {
        mainWindow.webContents.send('simulation:progress', { id, ...progress })
      })
      return result
    } catch (e) {
      return { type: 'error', payload: { message: e.message } }
    }
  })

  ipcMain.handle('simulation:ping', async () => {
    if (!isRunning()) return false
    const id = `ping-${Date.now()}`
    try {
      await sendAndWait({ id, type: 'ping' })
      return true
    } catch {
      return false
    }
  })

  ipcMain.handle('simulation:status', () => {
    return isRunning()
  })
}

module.exports = { registerSimulationChannels }
