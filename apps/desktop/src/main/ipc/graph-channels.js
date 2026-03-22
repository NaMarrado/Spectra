const { ipcMain } = require('electron')

function registerGraphChannels(mainWindow) {
  ipcMain.handle('graph:load', async (_event, graphData) => {
    mainWindow.webContents.send('graph:load-data', graphData)
    return true
  })
}

module.exports = { registerGraphChannels }
