const { ipcMain } = require('electron')
const crypto = require('crypto')
const { sendAndWait, isRunning, restartPython, setOnMessage, setOnReady } = require('../python/spawner')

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

  ipcMain.handle('simulation:run-graph', async (_event, data) => {
    if (!isRunning()) {
      return { error: 'Python not connected' }
    }

    const steps = data.steps || []
    const nodeOutputs = {}
    const nodeTimings = []
    const nodeLogs = {}
    const nodeInputs = {}

    for (const step of steps) {
      const inputs = {}
      for (const mapping of (step.inputMappings || [])) {
        inputs[mapping.portName] = nodeOutputs[mapping.sourceNodeId]?.[mapping.sourcePortName]
      }

      nodeInputs[step.nodeId] = inputs
      const stepLogs = []

      const id = crypto.randomUUID()
      const stepStart = Date.now()
      const result = await sendAndWait({
        id,
        type: 'execute_node',
        payload: { handler: step.handler, params: step.params || {}, inputs },
      }, (progress) => {
        mainWindow.webContents.send('simulation:progress', { id, ...progress })
      }, (logEntry) => {
        stepLogs.push({ ...logEntry, handler: step.handler, nodeId: step.nodeId })
      })
      const stepDuration = Date.now() - stepStart

      nodeLogs[step.nodeId] = stepLogs

      if (result.type === 'error') {
        nodeTimings.push({ nodeId: step.nodeId, handler: step.handler, duration_ms: stepDuration, status: 'failed' })
        return { error: result.payload?.message, step: step.nodeId, nodeTimings, nodeLogs, nodeInputs }
      }

      nodeTimings.push({ nodeId: step.nodeId, handler: step.handler, duration_ms: stepDuration, status: 'completed' })

      if (result.type === 'result' && result.payload?.outputs) {
        nodeOutputs[step.nodeId] = result.payload.outputs
      }
    }

    const outputStep = steps.find(s => s.handler === 'output_collector')
    if (!outputStep) {
      return { error: 'No Output node in graph', nodeTimings, nodeLogs, nodeInputs }
    }
    const results = nodeOutputs[outputStep.nodeId] || {}

    return { results, nodeOutputs, nodeTimings, nodeLogs, nodeInputs }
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

  ipcMain.handle('simulation:search', async (_event, payload) => {
    if (!isRunning()) {
      return { type: 'error', payload: { message: 'Python not connected' } }
    }
    const id = crypto.randomUUID()
    try {
      const result = await sendAndWait({ id, type: 'execute_node', payload: { handler: payload.handler, params: { query: payload.query, symbol: payload.query, source: payload.source || 'chemicals' }, inputs: {} } })
      return result
    } catch (e) {
      return { type: 'error', payload: { message: e.message } }
    }
  })

  ipcMain.handle('simulation:load-domain', async (_event, domain) => {
    if (!isRunning()) {
      return { type: 'error', payload: { message: 'Python not connected' } }
    }
    const id = crypto.randomUUID()
    try {
      return await sendAndWait({ id, type: 'load_domain', payload: { domain } })
    } catch (e) {
      return { type: 'error', payload: { message: e.message } }
    }
  })

  ipcMain.handle('simulation:restart', async () => {
    try {
      await restartPython()
      return new Promise((resolve) => {
        setOnReady(() => {
          mainWindow.webContents.send('python:ready')
          resolve({ restarted: true })
        })
      })
    } catch (e) {
      return { error: e.message }
    }
  })
}

module.exports = { registerSimulationChannels }
