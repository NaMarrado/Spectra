const http = require('http')
const { sendAndWait, isRunning } = require('../python/spawner')
const crypto = require('crypto')

let mainWindow = null
let lastResults = null
let apiServer = null

function startAPIServer(window, port = 3777) {
  mainWindow = window

  apiServer = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

    if (req.method === 'OPTIONS') {
      res.writeHead(200)
      res.end()
      return
    }

    try {
      const body = await readBody(req)
      const url = req.url

      if (req.method === 'GET' && url === '/api/status') {
        return respond(res, 200, {
          python: isRunning(),
          api: true,
          port,
        })
      }

      if (req.method === 'GET' && url === '/api/results') {
        return respond(res, 200, { results: lastResults })
      }

      if (req.method === 'GET' && url === '/api/views') {
        const views = ['summary', 'data']
        if (lastResults) {
          if (lastResults.spectrum) views.push('spectrum')
          if (lastResults.image) views.push('layers')
          if (lastResults.electrical) views.push('electrical')
          if (lastResults.profitability) views.push('profitability')
        }
        return respond(res, 200, { views })
      }

      if (req.method === 'GET' && url?.startsWith('/api/results/')) {
        const type = url.split('/api/results/')[1]
        if (!lastResults) return respond(res, 404, { error: 'No results available' })
        const data = lastResults[type]
        if (!data) return respond(res, 404, { error: `No "${type}" in results` })
        return respond(res, 200, { [type]: data })
      }

      if (req.method === 'POST' && url === '/api/workspace/create') {
        const data = JSON.parse(body)
        mainWindow.webContents.send('workspace:create', data.name || 'Untitled')
        return respond(res, 200, { created: true })
      }

      if (req.method === 'POST' && url === '/api/workspace/switch') {
        const data = JSON.parse(body)
        mainWindow.webContents.send('workspace:switch', data.index ?? 0)
        return respond(res, 200, { switched: true })
      }

      if (req.method === 'POST' && url === '/api/graph') {
        const data = JSON.parse(body)
        mainWindow.webContents.send('graph:load-data', normalizeGraph(data))
        return respond(res, 200, { loaded: true, nodes: data.nodes?.length ?? 0 })
      }

      if (req.method === 'POST' && url === '/api/python/exec') {
        const data = JSON.parse(body)
        if (!isRunning()) {
          return respond(res, 503, { error: 'Python not connected' })
        }
        const id = crypto.randomUUID()
        const result = await sendAndWait({ id, type: 'execute_node', payload: data })
        return respond(res, 200, result)
      }

      if (req.method === 'POST' && url === '/api/run') {
        const data = JSON.parse(body)
        if (!isRunning()) {
          return respond(res, 503, { error: 'Python not connected' })
        }

        const normalizedGraph = normalizeGraph(data.graph)
        mainWindow.webContents.send('graph:load-data', normalizedGraph)

        const steps = data.steps || buildStepsFromGraph(data.graph)
        const nodeOutputs = {}

        for (const step of steps) {
          const inputs = {}
          for (const mapping of (step.inputMappings || [])) {
            inputs[mapping.portName] = nodeOutputs[mapping.sourceNodeId]?.[mapping.sourcePortName]
          }

          const id = crypto.randomUUID()
          const result = await sendAndWait({
            id,
            type: 'execute_node',
            payload: { handler: step.handler, params: step.params || {}, inputs },
          })

          if (result.type === 'error') {
            return respond(res, 500, { error: result.payload?.message, step: step.nodeId })
          }

          if (result.type === 'result' && result.payload?.outputs) {
            nodeOutputs[step.nodeId] = result.payload.outputs
          }
        }

        // Collect ONLY from Output node — no fallback
        const outputStep = steps.find(s => s.handler === 'output_collector')
        if (!outputStep) {
          return respond(res, 400, { error: 'No Output node in graph. Add an Output node and connect results to it.' })
        }
        const allResults = nodeOutputs[outputStep.nodeId] || {}
        lastResults = allResults

        mainWindow.webContents.send('simulation:complete', allResults)

        return respond(res, 200, {
          results: allResults,
          nodeOutputs,
        })
      }

      respond(res, 404, { error: 'Not found' })
    } catch (e) {
      respond(res, 500, { error: e.message })
    }
  })

  apiServer.listen(port, '127.0.0.1', () => {
    console.log(`[Spectra API] http://127.0.0.1:${port}`)
  })
}

function respond(res, status, data) {
  res.writeHead(status)
  res.end(JSON.stringify(data, null, 2))
}

function readBody(req) {
  return new Promise((resolve) => {
    let body = ''
    req.on('data', (chunk) => { body += chunk })
    req.on('end', () => resolve(body))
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
