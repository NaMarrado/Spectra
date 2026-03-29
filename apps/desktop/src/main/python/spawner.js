const { spawn } = require('child_process')
const path = require('path')
const cbor = require('cbor-x')

const BINARY_HEADER = Buffer.from('\x00CBOR')

let pythonProcess = null
let messageCallbacks = new Map()
let onReady = null
let onMessage = null

function spawnPython() {
  const simEnginePath = path.join(__dirname, '..', '..', '..', '..', '..', 'python', 'sim-engine')
  const wslPath = simEnginePath.replace(/\\/g, '/').replace(/^([A-Z]):/, (_, d) => `/mnt/${d.toLowerCase()}`)

  pythonProcess = spawn('wsl', ['-d', 'Ubuntu-24.04', '-u', 'root', '--', 'bash', '-c', `cd "${wslPath}" && python3 -m src`], {
    stdio: ['pipe', 'pipe', 'pipe'],
  })

  let buffer = Buffer.alloc(0)

  pythonProcess.stdout.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, chunk])
    processBuffer()
  })

  function processBuffer() {
    while (buffer.length >= 9) {
      if (!buffer.subarray(0, 5).equals(BINARY_HEADER)) {
        console.error('[Python IPC] Invalid frame: expected CBOR header')
        buffer = Buffer.alloc(0)
        return
      }
      const size = buffer.readUInt32BE(5)
      if (buffer.length < 9 + size) return
      const packed = buffer.subarray(9, 9 + size)
      buffer = buffer.subarray(9 + size)
      try {
        const msg = cbor.decode(packed)
        handleMessage(msg)
      } catch (e) {
        console.error('[Python IPC CBOR Error]', e.message)
      }
    }
  }

  function handleMessage(msg) {
    if (msg.type === 'ready' && onReady) onReady()
    if (onMessage) onMessage(msg)
    const cb = messageCallbacks.get(msg.id)
    if (cb) {
      if (msg.type === 'result' || msg.type === 'error' || msg.type === 'pong') {
        cb.resolve(msg)
        messageCallbacks.delete(msg.id)
      } else if (msg.type === 'progress' && cb.onProgress) {
        cb.onProgress(msg.payload)
      } else if (msg.type === 'log' && cb.onLog) {
        cb.onLog(msg.payload)
      }
    }
  }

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
  const packed = cbor.encode(msg)
  const header = Buffer.alloc(9)
  BINARY_HEADER.copy(header, 0)
  header.writeUInt32BE(packed.length, 5)
  pythonProcess.stdin.write(header)
  pythonProcess.stdin.write(packed)
}

function sendAndWait(msg, onProgress, onLog) {
  return new Promise((resolve, reject) => {
    messageCallbacks.set(msg.id, { resolve, reject, onProgress, onLog })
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

function restartPython() {
  return new Promise((resolve) => {
    if (pythonProcess && !pythonProcess.killed) {
      pythonProcess.on('close', () => {
        pythonProcess = null
        messageCallbacks.clear()
        const proc = spawnPython()
        resolve(proc)
      })
      pythonProcess.kill()
    } else {
      pythonProcess = null
      messageCallbacks.clear()
      const proc = spawnPython()
      resolve(proc)
    }
  })
}

function setOnReady(cb) { onReady = cb }
function setOnMessage(cb) { onMessage = cb }

module.exports = { spawnPython, sendMessage, sendAndWait, isRunning, restartPython, setOnReady, setOnMessage }
