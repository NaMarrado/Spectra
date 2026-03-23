import { useEffect } from 'react'
import { useGraphStore } from '../stores/graph-store'
import { useWorkspaceStore } from '../stores/workspace-store'
import { getNodeType } from '@spectra/node-registry'
import { CATEGORY_COLORS } from '@spectra/graph-engine'

interface GraphAPINode {
  id: string
  typeId: string
  x: number
  y: number
  params?: Record<string, unknown>
}

interface GraphAPIEdge {
  source: string
  sourcePort: string
  target: string
  targetPort: string
}

interface GraphAPIData {
  nodes: GraphAPINode[]
  edges: GraphAPIEdge[]
}

function loadGraph(data: GraphAPIData) {
  const store = useGraphStore.getState()
  store.onNodesChange(store.nodes.map((n) => ({ id: n.id, type: 'remove' as const })))
  store.onEdgesChange(store.edges.map((e) => ({ id: e.id, type: 'remove' as const })))

  for (const node of data.nodes) {
    const typeDef = getNodeType(node.typeId)
    const defaultParams = typeDef
      ? Object.fromEntries(typeDef.params.map((p) => [p.name, p.default]))
      : {}

    store.addNode({
      id: node.id,
      type: node.typeId === '__comment__' ? 'commentNode' : 'spectraNode',
      position: { x: node.x, y: node.y },
      data: {
        typeId: node.typeId,
        paramValues: { ...defaultParams, ...(node.params ?? {}) },
      },
      selected: false,
    })
  }

  for (const edge of data.edges) {
    const sourceNode = data.nodes.find((n) => n.id === edge.source)
    const typeDef = sourceNode ? getNodeType(sourceNode.typeId) : undefined
    const color = typeDef ? CATEGORY_COLORS[typeDef.category] : 'var(--text-muted)'

    useGraphStore.setState((s) => ({
      edges: [...s.edges, {
        id: `e-${edge.source}-${edge.sourcePort}-${edge.target}-${edge.targetPort}`,
        source: edge.source,
        sourceHandle: edge.sourcePort,
        target: edge.target,
        targetHandle: edge.targetPort,
        type: 'smoothstep',
        style: { stroke: color, strokeWidth: 2.5 },
      }],
    }))
  }
}

export function useGraphAPI() {
  useEffect(() => {
    // Register global function for direct JS execution from main process
    (window as unknown as Record<string, unknown>).__spectraLoadGraph = loadGraph

    const cleanup = window.spectra?.graph?.onLoad(loadGraph)

    const cleanupWsCreate = window.spectra?.workspace?.onCreate((name: string) => {
      useWorkspaceStore.getState().addWorkspace(name)
    })

    const cleanupWsSwitch = window.spectra?.workspace?.onSwitch((index: number) => {
      const ws = useWorkspaceStore.getState().workspaces[index]
      if (ws) useWorkspaceStore.getState().setActive(ws.id)
    })

    return () => { cleanup?.(); cleanupWsCreate?.(); cleanupWsSwitch?.() }
  }, [])
}
