const { ipcMain, dialog } = require('electron')
const fs = require('fs')
const path = require('path')

function registerFileChannels(mainWindow) {
  ipcMain.handle('file:save', async (_event, filePath, data) => {
    fs.writeFileSync(filePath, data, 'utf-8')
    mainWindow.setTitle(`Spectra — ${path.basename(filePath)}`)
    return filePath
  })

  ipcMain.handle('file:save-as', async (_event, data) => {
    const result = await dialog.showSaveDialog(mainWindow, {
      filters: [{ name: 'Spectra Project', extensions: ['spectra'] }],
      defaultPath: 'untitled.spectra',
    })
    if (result.canceled || !result.filePath) return null
    fs.writeFileSync(result.filePath, data, 'utf-8')
    mainWindow.setTitle(`Spectra — ${path.basename(result.filePath)}`)
    return result.filePath
  })

  ipcMain.handle('file:open', async () => {
    const result = await dialog.showOpenDialog(mainWindow, {
      filters: [{ name: 'Spectra Project', extensions: ['spectra'] }],
      properties: ['openFile'],
    })
    if (result.canceled || result.filePaths.length === 0) return null
    const filePath = result.filePaths[0]
    const data = fs.readFileSync(filePath, 'utf-8')
    mainWindow.setTitle(`Spectra — ${path.basename(filePath)}`)
    return { path: filePath, data }
  })
}

module.exports = { registerFileChannels }
