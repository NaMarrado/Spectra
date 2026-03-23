const { spawn } = require('child_process')
const path = require('path')
const readline = require('readline')

let pythonProcess = null
let messageCallbacks = new Map()
let onReady = null
let onMessage = null

function spawnPython() {
  const simEnginePath = path.join(__dirname, '..', '..', '..', '..', '..', 'python', 'sim-engine')

  // Convert Windows path to WSL path
  const wslPath = simEnginePath.replace(/\\/g, '/').replace(/^([A-Z]):/, (_, d) => `/mnt/${d.toLowerCase()}`)

  pythonProcess = spawn('wsl', ['-d', 'Ubuntu-24.04', '-u', 'root', '--', 'bash', '-c', `cd "${wslPath}" && python3 -m src`], {
    stdio: ['pipe', 'pipe', 'pipe'],
  })

  const rl = readline.createInterface({ input: pythonProcess.stdout })

  rl.on('line', (line) => {
    try {
      const msg = JSON.parse(line)

      if (msg.type === 'ready' && onReady) {
        onReady()
      }

      if (onMessage) {
        onMessage(msg)
      }

      const cb = messageCallbacks.get(msg.id)
      if (cb) {
        if (msg.type === 'result' || msg.type === 'error' || msg.type === 'pong') {
          cb.resolve(msg)
          messageCallbacks.delete(msg.id)
        } else if (msg.type === 'progress' && cb.onProgress) {
          cb.onProgress(msg.payload)
        }
      }
    } catch (e) {
      console.error('[Python IPC Parse Error]', e.message, line.substring(0, 200))
    }
  })

  pythonProcess.stderr.on('data', (data) => {
    console.error('[Python]', data.toString())
  })

  pythonProcess.on('close', (code) => {
    console.log('[Python] process exited with code', code)
    pythonProcess = null
  })

  return pythonProcess
}

function sendMessage(msg) {
  if (!pythonProcess || !pythonProcess.stdin.writable) return
  pythonProcess.stdin.write(JSON.stringify(msg) + '\n')
}

function sendAndWait(msg, onProgress) {
  return new Promise((resolve, reject) => {
    messageCallbacks.set(msg.id, { resolve, reject, onProgress })
    sendMessage(msg)
    setTimeout(() => {
      if (messageCallbacks.has(msg.id)) {
        messageCallbacks.delete(msg.id)
        reject(new Error('Timeout'))
      }
    }, 300000)
  })
}

function isRunning() {
  return pythonProcess !== null && !pythonProcess.killed
}

function setOnReady(cb) { onReady = cb }
function setOnMessage(cb) { onMessage = cb }

module.exports = { spawnPython, sendMessage, sendAndWait, isRunning, setOnReady, setOnMessage }
