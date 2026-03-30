const path = require('path')
require('dotenv').config({ path: path.resolve(__dirname, '../../../../.env') })

const { app, BrowserWindow, Menu } = require('electron')
const { registerFileChannels } = require('./ipc/file-channels')
const { registerSimulationChannels } = require('./ipc/simulation-channels')
const { registerGraphChannels } = require('./ipc/graph-channels')
const { spawnPython, setOnReady } = require('./python/spawner')
const { startAPIServer } = require('./api/server')

const API_PORT = parseInt(process.env.SPECTRA_API_PORT, 10)
const DEV_PORT = parseInt(process.env.SPECTRA_DEV_PORT, 10)

if (!API_PORT || API_PORT < 1 || API_PORT > 65535) {
  throw new Error(`SPECTRA_API_PORT must be set to a valid port (1-65535) in .env. Got: ${process.env.SPECTRA_API_PORT}`)
}
if (!DEV_PORT || DEV_PORT < 1 || DEV_PORT > 65535) {
  throw new Error(`SPECTRA_DEV_PORT must be set to a valid port (1-65535) in .env. Got: ${process.env.SPECTRA_DEV_PORT}`)
}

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
  startAPIServer(mainWindow, API_PORT)

  mainWindow.loadURL(`http://localhost:${DEV_PORT}`)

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
