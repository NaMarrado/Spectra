const { ipcMain } = require('electron')

function registerGraphChannels(mainWindow) {
  ipcMain.handle('graph:load', async (_event, graphData) => {
    mainWindow.webContents.send('graph:load-data', graphData)
    return true
  })
}

function loadGraphDirect(mainWindow, graphData) {
  const json = JSON.stringify(graphData).replace(/\\/g, '\\\\').replace(/'/g, "\\'")
  mainWindow.webContents.executeJavaScript(`
    (function() {
      const data = JSON.parse('${json}');
      window.__spectraLoadGraph && window.__spectraLoadGraph(data);
    })()
  `).catch(() => {})
}

module.exports = { registerGraphChannels, loadGraphDirect }
