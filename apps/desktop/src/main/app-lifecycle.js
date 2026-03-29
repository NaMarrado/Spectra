const { app, BrowserWindow, Menu } = require('electron')
const path = require('path')
const { registerFileChannels } = require('./ipc/file-channels')
const { registerSimulationChannels } = require('./ipc/simulation-channels')
const { registerGraphChannels } = require('./ipc/graph-channels')
const { spawnPython, setOnReady } = require('./python/spawner')
const { startAPIServer } = require('./api/server')

let mainWindow = null

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 640,
    title: 'Spectra',
    backgroundColor: '#09090b',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  })

  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })

  registerFileChannels(mainWindow)
  registerSimulationChannels(mainWindow)
  registerGraphChannels(mainWindow)

  setOnReady(() => {
    mainWindow.webContents.send('python:ready')
  })
  spawnPython()
  startAPIServer(mainWindow, 3777)

  mainWindow.loadURL('http://localhost:5173')

  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.control && input.key.toLowerCase() === 's' && input.type === 'keyDown') {
      event.preventDefault()
      mainWindow.webContents.send('shortcut:save')
    }
  })

  return mainWindow
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null)
  createMainWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
