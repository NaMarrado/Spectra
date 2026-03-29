import { create } from 'zustand'
import type { Node, Edge } from '@xyflow/react'
import { useGraphStore } from './graph-store'
import { useSimulationStore } from './simulation-store'

interface WorkspaceData {
  id: string
  name: string
  nodes: Node[]
  edges: Edge[]
  results: Record<string, unknown> | null
  metrics: Record<string, number | string>
  domain: string | null
  isDirty: boolean
}

interface WorkspaceState {
  workspaces: WorkspaceData[]
  activeId: string

  addWorkspace: (name?: string) => void
  removeWorkspace: (id: string) => void
  setActive: (id: string) => void
  renameWorkspace: (id: string, name: string) => void
  saveCurrentToWorkspace: () => void
}

function createEmptyWorkspace(name: string): WorkspaceData {
  return {
    id: `ws-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    nodes: [],
    edges: [],
    results: null,
    metrics: {},
    domain: null,
    isDirty: false,
  }
}

const initial = createEmptyWorkspace('Untitled')

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  workspaces: [initial],
  activeId: initial.id,

  saveCurrentToWorkspace: () => {
    const graph = useGraphStore.getState()
    const sim = useSimulationStore.getState()
    set({
      workspaces: get().workspaces.map((ws) =>
        ws.id === get().activeId
          ? { ...ws, nodes: graph.nodes, edges: graph.edges, results: sim.results, metrics: sim.metrics, domain: sim.domain, isDirty: true }
          : ws
      ),
    })
  },

  addWorkspace: (name) => {
    get().saveCurrentToWorkspace()
    const ws = createEmptyWorkspace(name ?? 'Untitled')
    set({ workspaces: [...get().workspaces, ws], activeId: ws.id })
    useGraphStore.setState({ nodes: [], edges: [], selectedNodeId: null, past: [], future: [], canUndo: false, canRedo: false })
    useSimulationStore.setState({ status: 'idle', results: null, metrics: {}, domain: null, nodeTimings: [], perNodeOutputs: {}, nodeLogs: {}, nodeInputs: {}, lastRunDuration: null, error: null, progress: 0 })
  },

  removeWorkspace: (id) => {
    const { workspaces, activeId } = get()
    if (workspaces.length <= 1) return
    const remaining = workspaces.filter((ws) => ws.id !== id)
    if (activeId === id) {
      const newActive = remaining[0]
      set({ workspaces: remaining, activeId: newActive.id })
      useGraphStore.setState({ nodes: newActive.nodes, edges: newActive.edges, selectedNodeId: null, past: [], future: [], canUndo: false, canRedo: false })
      useSimulationStore.setState({ status: newActive.results ? 'completed' : 'idle', results: newActive.results, metrics: newActive.metrics, domain: newActive.domain as never })
    } else {
      set({ workspaces: remaining })
    }
  },

  setActive: (id) => {
    if (id === get().activeId) return
    get().saveCurrentToWorkspace()
    const target = get().workspaces.find((ws) => ws.id === id)
    if (!target) return
    set({ activeId: id })
    useGraphStore.setState({ nodes: target.nodes, edges: target.edges, selectedNodeId: null, past: [], future: [], canUndo: false, canRedo: false })
    useSimulationStore.setState({ status: target.results ? 'completed' : 'idle', results: target.results, metrics: target.metrics, domain: target.domain as never, nodeTimings: [], perNodeOutputs: {}, nodeLogs: {}, nodeInputs: {}, lastRunDuration: null, error: null, progress: 0 })
  },

  renameWorkspace: (id, name) => {
    set({ workspaces: get().workspaces.map((ws) => ws.id === id ? { ...ws, name } : ws) })
  },
}))
