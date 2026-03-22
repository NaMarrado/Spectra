import { create } from 'zustand'
import type { Node, Edge, OnNodesChange, OnEdgesChange, Connection } from '@xyflow/react'
import { applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react'
import { getNodeType } from '@spectra/node-registry'
import { CATEGORY_COLORS } from '@spectra/graph-engine'

interface GraphState {
  nodes: Node[]
  edges: Edge[]
  selectedNodeId: string | null

  onNodesChange: OnNodesChange
  onEdgesChange: OnEdgesChange
  onConnect: (connection: Connection) => void

  addNode: (node: Node) => void
  removeNode: (id: string) => void
  setSelectedNode: (id: string | null) => void
}

export const useGraphStore = create<GraphState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) })
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) })
  },

  onConnect: (connection) => {
    const sourceNode = get().nodes.find((n) => n.id === connection.source)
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
    set({ edges: [...get().edges, edge] })
  },

  addNode: (node) => {
    set({ nodes: [...get().nodes, node] })
  },

  removeNode: (id) => {
    set({
      nodes: get().nodes.filter((n) => n.id !== id),
      edges: get().edges.filter((e) => e.source !== id && e.target !== id),
      selectedNodeId: get().selectedNodeId === id ? null : get().selectedNodeId,
    })
  },

  setSelectedNode: (id) => {
    set({ selectedNodeId: id })
  },
}))
