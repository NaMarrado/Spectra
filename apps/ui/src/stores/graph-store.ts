import { create } from 'zustand'
import type { Node, Edge, OnNodesChange, OnEdgesChange, Connection } from '@xyflow/react'
import { applyNodeChanges, applyEdgeChanges } from '@xyflow/react'
import { getNodeType } from '@spectra/node-registry'
import { CATEGORY_COLORS } from '@spectra/graph-engine'
import type { GroupDefinition } from '@spectra/graph-engine'

interface Snapshot {
  nodes: Node[]
  edges: Edge[]
}

interface GraphState {
  nodes: Node[]
  edges: Edge[]
  selectedNodeId: string | null

  past: Snapshot[]
  future: Snapshot[]
  canUndo: boolean
  canRedo: boolean

  onNodesChange: OnNodesChange
  onEdgesChange: OnEdgesChange
  onConnect: (connection: Connection) => void

  addNode: (node: Node) => void
  removeNode: (id: string) => void
  setSelectedNode: (id: string | null) => void
  updateNodeParam: (nodeId: string, paramName: string, value: unknown) => void
  collapseToGroup: (nodeIds: string[], name?: string) => void
  expandGroup: (groupNodeId: string) => void
  undo: () => void
  redo: () => void
}

function saveSnapshot(state: GraphState): Snapshot {
  return { nodes: [...state.nodes], edges: [...state.edges] }
}

export const useGraphStore = create<GraphState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  past: [],
  future: [],
  canUndo: false,
  canRedo: false,

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) })
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) })
  },

  onConnect: (connection) => {
    const s = get()
    const snapshot = saveSnapshot(s)
    const sourceNode = s.nodes.find((n) => n.id === connection.source)
    const typeId = sourceNode?.data?.typeId as string | undefined
    const typeDef = typeId ? getNodeType(typeId) : undefined
    const color = typeDef ? CATEGORY_COLORS[typeDef.category] : 'var(--text-muted)'

    const edge: Edge = {
      ...connection,
      id: `e-${connection.source}-${connection.sourceHandle}-${connection.target}-${connection.targetHandle}`,
      type: 'smoothstep',
      style: { stroke: color, strokeWidth: 2.5 },
      animated: false,
    }
    set({ edges: [...s.edges, edge], past: [...s.past, snapshot].slice(-50), future: [], canUndo: true, canRedo: false })
  },

  addNode: (node) => {
    const s = get()
    const snapshot = saveSnapshot(s)
    set({ nodes: [...s.nodes, node], past: [...s.past, snapshot].slice(-50), future: [], canUndo: true, canRedo: false })
  },

  removeNode: (id) => {
    const s = get()
    const snapshot = saveSnapshot(s)
    set({
      nodes: s.nodes.filter((n) => n.id !== id),
      edges: s.edges.filter((e) => e.source !== id && e.target !== id),
      selectedNodeId: s.selectedNodeId === id ? null : s.selectedNodeId,
      past: [...s.past, snapshot].slice(-50),
      future: [],
      canUndo: true,
      canRedo: false,
    })
  },

  setSelectedNode: (id) => {
    set({ selectedNodeId: id })
  },

  updateNodeParam: (nodeId, paramName, value) => {
    const s = get()
    const snapshot = saveSnapshot(s)
    set({
      nodes: s.nodes.map((n) =>
        n.id === nodeId
          ? { ...n, data: { ...n.data, paramValues: { ...(n.data.paramValues as Record<string, unknown>), [paramName]: value } } }
          : n
      ),
      past: [...s.past, snapshot].slice(-50),
      future: [],
      canUndo: true,
      canRedo: false,
    })
  },

  collapseToGroup: (nodeIds, name = 'Group') => {
    const s = get()
    const snapshot = saveSnapshot(s)
    const selectedNodes = s.nodes.filter((n) => nodeIds.includes(n.id))
    if (selectedNodes.length < 2) return

    const innerEdges = s.edges.filter((e) => nodeIds.includes(e.source) && nodeIds.includes(e.target))
    const externalEdgesIn = s.edges.filter((e) => !nodeIds.includes(e.source) && nodeIds.includes(e.target))
    const externalEdgesOut = s.edges.filter((e) => nodeIds.includes(e.source) && !nodeIds.includes(e.target))

    const exposedInputs = externalEdgesIn.map((e) => ({
      portName: `in_${e.target}_${e.targetHandle}`,
      innerNodeId: e.target,
      innerPortName: e.targetHandle ?? '',
      type: 'any',
      label: e.targetHandle ?? 'Input',
    }))

    const exposedOutputs = externalEdgesOut.map((e) => ({
      portName: `out_${e.source}_${e.sourceHandle}`,
      innerNodeId: e.source,
      innerPortName: e.sourceHandle ?? '',
      type: 'any',
      label: e.sourceHandle ?? 'Output',
    }))

    const avgX = selectedNodes.reduce((s, n) => s + n.position.x, 0) / selectedNodes.length
    const avgY = selectedNodes.reduce((s, n) => s + n.position.y, 0) / selectedNodes.length

    const group: GroupDefinition = {
      id: `group-${Date.now()}`,
      name,
      innerNodes: selectedNodes.map((n) => ({
        id: n.id,
        typeId: n.data.typeId as string,
        position: n.position,
        paramValues: (n.data.paramValues as Record<string, unknown>) ?? {},
      })),
      innerEdges: innerEdges.map((e) => ({
        id: e.id, source: e.source, sourceHandle: e.sourceHandle ?? null, target: e.target, targetHandle: e.targetHandle ?? null,
      })),
      exposedInputs,
      exposedOutputs,
    }

    const groupNode: Node = {
      id: group.id,
      type: 'groupNode',
      position: { x: avgX, y: avgY },
      data: { typeId: '__group__', group },
      selected: false,
    }

    const remainingNodes = s.nodes.filter((n) => !nodeIds.includes(n.id))
    const remainingEdges = s.edges.filter((e) => !nodeIds.includes(e.source) && !nodeIds.includes(e.target))

    const rewiredEdgesIn = externalEdgesIn.map((e) => ({
      ...e,
      target: group.id,
      targetHandle: `in_${e.target}_${e.targetHandle}`,
    }))
    const rewiredEdgesOut = externalEdgesOut.map((e) => ({
      ...e,
      source: group.id,
      sourceHandle: `out_${e.source}_${e.sourceHandle}`,
    }))

    set({
      nodes: [...remainingNodes, groupNode],
      edges: [...remainingEdges, ...rewiredEdgesIn, ...rewiredEdgesOut],
      selectedNodeId: group.id,
      past: [...s.past, snapshot].slice(-50),
      future: [],
      canUndo: true,
      canRedo: false,
    })
  },

  expandGroup: (groupNodeId) => {
    const s = get()
    const snapshot = saveSnapshot(s)
    const groupNode = s.nodes.find((n) => n.id === groupNodeId)
    if (!groupNode || !groupNode.data.group) return

    const group = groupNode.data.group as GroupDefinition
    const restoredNodes = group.innerNodes.map((n) => ({
      id: n.id,
      type: 'spectraNode',
      position: { x: groupNode.position.x + (n.position.x - groupNode.position.x), y: groupNode.position.y + (n.position.y - groupNode.position.y) },
      data: { typeId: n.typeId, paramValues: n.paramValues },
      selected: false,
    }))

    const restoredEdges = group.innerEdges.map((e) => ({
      id: e.id, source: e.source, sourceHandle: e.sourceHandle, target: e.target, targetHandle: e.targetHandle,
      type: 'smoothstep', style: { strokeWidth: 2.5 },
    }))

    const externalEdges = s.edges.filter((e) => e.source === groupNodeId || e.target === groupNodeId)
    const rewired = externalEdges.map((e) => {
      if (e.target === groupNodeId) {
        const mapping = group.exposedInputs.find((p) => p.portName === e.targetHandle)
        if (mapping) return { ...e, target: mapping.innerNodeId, targetHandle: mapping.innerPortName }
      }
      if (e.source === groupNodeId) {
        const mapping = group.exposedOutputs.find((p) => p.portName === e.sourceHandle)
        if (mapping) return { ...e, source: mapping.innerNodeId, sourceHandle: mapping.innerPortName }
      }
      return e
    })

    const otherNodes = s.nodes.filter((n) => n.id !== groupNodeId)
    const otherEdges = s.edges.filter((e) => e.source !== groupNodeId && e.target !== groupNodeId)

    set({
      nodes: [...otherNodes, ...restoredNodes],
      edges: [...otherEdges, ...restoredEdges, ...rewired],
      selectedNodeId: null,
      past: [...s.past, snapshot].slice(-50),
      future: [],
      canUndo: true,
      canRedo: false,
    })
  },

  undo: () => {
    const s = get()
    if (s.past.length === 0) return
    const prev = s.past[s.past.length - 1]
    const currentSnapshot = saveSnapshot(s)
    set({
      nodes: prev.nodes,
      edges: prev.edges,
      past: s.past.slice(0, -1),
      future: [...s.future, currentSnapshot],
      canUndo: s.past.length > 1,
      canRedo: true,
    })
  },

  redo: () => {
    const s = get()
    if (s.future.length === 0) return
    const next = s.future[s.future.length - 1]
    const currentSnapshot = saveSnapshot(s)
    set({
      nodes: next.nodes,
      edges: next.edges,
      past: [...s.past, currentSnapshot],
      future: s.future.slice(0, -1),
      canUndo: true,
      canRedo: s.future.length > 1,
    })
  },
}))
