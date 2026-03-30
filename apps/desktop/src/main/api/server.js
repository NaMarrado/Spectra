if (!process.env.NODE_ENV) process.env.NODE_ENV = 'development'
const express = require('express')
const expressOasGenerator = require('express-oas-generator')
const { sendAndWait, isRunning } = require('../python/spawner')
const crypto = require('crypto')

let mainWindow = null
let lastResults = null
let lastNodeLogs = null
let lastNodeInputs = null
let lastNodeOutputs = null

function startAPIServer(window, port = 3777) {
  mainWindow = window
  const app = express()

  app.use(express.json({ limit: '50mb' }))

  expressOasGenerator.handleResponses(app, {
    openapi: '3.0.0',
    info: { title: 'Spectra Engine API', version: '1.0.0' },
  })

  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    if (req.method === 'OPTIONS') return res.sendStatus(200)
    next()
  })

  app.get('/api/status', (req, res) => {
    res.json({ python: isRunning(), api: true, port })
  })

  app.get('/api/results', (req, res) => {
    res.json({ results: lastResults })
  })

  const VIEW_DETECTORS = [
    { id: 'spectrum', key: 'spectrum' },
    { id: 'layers', key: 'image' },
    { id: 'electrical', key: 'electrical' },
    { id: 'profitability', key: 'profitability' },
    { id: 'dynamics', key: 'dynamics' },
    { id: 'quantum-state', key: 'quantum_state' },
    { id: 'wigner', key: 'wigner' },
    { id: 'q-function', key: 'q_function' },
    { id: 'correlation', key: 'correlation' },
    { id: 'power-spectrum', key: 'spectrum_result' },
    { id: 'matrix', key: 'matrix_result' },
    { id: 'fft', key: 'fft_data' },
    { id: 'histogram', key: 'histogram' },
    { id: 'floquet', key: 'floquet' },
    { id: 'fit', key: 'fit' },
    { id: 'kinetics', key: 'concentration' },
    { id: 'thermodynamics', key: 'thermodynamics' },
    { id: 'molecule', key: 'molecule' },
    { id: 'reaction', key: 'reaction' },
    { id: 'molecule_3d', key: 'molecule' },
  ]

  app.get('/api/views', (req, res) => {
    const views = ['summary', 'data']
    if (lastResults) {
      for (const { id, key } of VIEW_DETECTORS) {
        if (lastResults[key]) {
          views.push(id)
        }
      }
    }
    views.push('terminal')
    res.json({ views })
  })

  app.get('/api/results/:type', (req, res) => {
    if (!lastResults) return res.status(404).json({ error: 'No results available' })
    const data = lastResults[req.params.type]
    if (!data) return res.status(404).json({ error: `No "${req.params.type}" in results` })
    res.json({ [req.params.type]: data })
  })

  app.get('/api/logs', (req, res) => {
    if (!lastNodeLogs) return res.status(404).json({ error: 'No logs available' })
    const allLogs = []
    for (const [nodeId, logs] of Object.entries(lastNodeLogs)) {
      for (const entry of logs) allLogs.push({ ...entry, nodeId })
    }
    allLogs.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))
    res.json({ logs: allLogs })
  })

  app.get('/api/node/:id/logs', (req, res) => {
    const nodeId = req.params.id
    if (!lastNodeLogs) return res.status(404).json({ error: 'No logs available — run a simulation first' })
    const logs = lastNodeLogs[nodeId]
    if (!logs) return res.status(404).json({ error: `No logs for node "${nodeId}"` })
    res.json({ nodeId, logs, inputs: lastNodeInputs?.[nodeId], outputs: lastNodeOutputs?.[nodeId] })
  })

  app.post('/api/graph', (req, res) => {
    mainWindow.webContents.send('graph:load-data', normalizeGraph(req.body))
    res.json({ loaded: true, nodes: req.body.nodes?.length ?? 0 })
  })

  app.post('/api/run', async (req, res) => {
    try {
      const data = req.body
      if (!isRunning()) {
        return res.status(503).json({ error: 'Python not connected' })
      }

      const normalizedGraph = normalizeGraph(data.graph)
      mainWindow.webContents.send('graph:load-data', normalizedGraph)

      const steps = data.steps || buildStepsFromGraph(data.graph)
      const nodeOutputs = {}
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
        const result = await sendAndWait({
          id,
          type: 'execute_node',
          payload: { handler: step.handler, params: step.params || {}, inputs },
        }, null, (logEntry) => {
          stepLogs.push({ ...logEntry, handler: step.handler, nodeId: step.nodeId })
        })

        nodeLogs[step.nodeId] = stepLogs

        if (result.type === 'error') {
          lastNodeLogs = nodeLogs
          lastNodeInputs = nodeInputs
          lastNodeOutputs = nodeOutputs
          return res.status(500).json({ error: result.payload?.message, step: step.nodeId, nodeLogs, nodeInputs })
        }

        if (result.type === 'result' && result.payload?.outputs) {
          nodeOutputs[step.nodeId] = result.payload.outputs
        }
      }

      const outputStep = steps.find(s => s.handler === 'output_collector')
      if (!outputStep) {
        return res.status(400).json({ error: 'No Output node in graph. Add an Output node and connect results to it.' })
      }
      const allResults = nodeOutputs[outputStep.nodeId] || {}
      lastResults = allResults
      lastNodeLogs = nodeLogs
      lastNodeInputs = nodeInputs
      lastNodeOutputs = nodeOutputs

      mainWindow.webContents.send('simulation:complete', allResults)

      res.json({
        results: allResults,
        nodeOutputs,
        nodeLogs,
        nodeInputs,
      })
    } catch (e) {
      res.status(500).json({ error: e.message })
    }
  })

  app.post('/api/python/exec', async (req, res) => {
    try {
      if (!isRunning()) {
        return res.status(503).json({ error: 'Python not connected' })
      }
      const id = crypto.randomUUID()
      const result = await sendAndWait({ id, type: 'execute_node', payload: req.body })
      res.json(result)
    } catch (e) {
      res.status(500).json({ error: e.message })
    }
  })

  app.post('/api/workspace/create', (req, res) => {
    mainWindow.webContents.send('workspace:create', req.body.name || 'Untitled')
    res.json({ created: true })
  })

  app.post('/api/workspace/switch', (req, res) => {
    mainWindow.webContents.send('workspace:switch', req.body.index ?? 0)
    res.json({ switched: true })
  })

  expressOasGenerator.handleRequests()

  app.listen(port, '127.0.0.1', () => {
    console.log(`[Spectra API] http://127.0.0.1:${port}`)
    console.log(`[Spectra API] Docs: http://127.0.0.1:${port}/api-docs/v3`)
    console.log(`[Spectra API] Spec: http://127.0.0.1:${port}/api-spec/v3`)
  })
}

function normalizeGraph(graph) {
  if (!graph || !graph.nodes) return graph
  return {
    ...graph,
    nodes: graph.nodes.map((n) => ({
      ...n,
      x: n.x ?? n.position?.x ?? 0,
      y: n.y ?? n.position?.y ?? 0,
    })),
  }
}

function buildStepsFromGraph(graph) {
  if (!graph || !graph.nodes) return []
  return graph.nodes.map((n) => ({
    nodeId: n.id,
    handler: n.handler || (n.typeId?.split('.').pop() || '').replace(/-/g, '_'),
    params: n.params || {},
    inputMappings: (graph.edges || [])
      .filter((e) => e.target === n.id)
      .map((e) => ({
        portName: e.targetPort,
        sourceNodeId: e.source,
        sourcePortName: e.sourcePort,
      })),
  }))
}

module.exports = { startAPIServer }
