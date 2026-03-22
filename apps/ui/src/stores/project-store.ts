import { create } from 'zustand'
import { serializeGraph, deserializeGraph } from '@spectra/persistence'
import { useGraphStore } from './graph-store'

interface ProjectState {
  filePath: string | null
  fileName: string
  isDirty: boolean

  markDirty: () => void
  markClean: () => void
  save: () => Promise<void>
  saveAs: () => Promise<void>
  open: () => Promise<void>
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  filePath: null,
  fileName: 'Untitled',
  isDirty: false,

  markDirty: () => set({ isDirty: true }),
  markClean: () => set({ isDirty: false }),

  save: async () => {
    const { filePath, fileName } = get()
    const graphState = useGraphStore.getState()
    const data = serializeGraph(graphState, fileName)

    if (filePath && window.spectra?.file) {
      await window.spectra.file.save(filePath, data)
      set({ isDirty: false })
    } else {
      await get().saveAs()
    }
  },

  saveAs: async () => {
    if (!window.spectra?.file) return
    const graphState = useGraphStore.getState()
    const data = serializeGraph(graphState, get().fileName)
    const result = await window.spectra.file.saveAs(data)
    if (result) {
      const name = result.replace(/^.*[\\/]/, '').replace('.spectra', '')
      set({ filePath: result, fileName: name, isDirty: false })
    }
  },

  open: async () => {
    if (!window.spectra?.file) return
    const result = await window.spectra.file.open()
    if (!result) return

    const { nodes, edges, metadata } = deserializeGraph(result.data)
    const graphStore = useGraphStore.getState()

    graphStore.onNodesChange(graphStore.nodes.map((n) => ({ id: n.id, type: 'remove' as const })))
    graphStore.onEdgesChange(graphStore.edges.map((e) => ({ id: e.id, type: 'remove' as const })))

    nodes.forEach((n) => graphStore.addNode(n))
    edges.forEach((e) => {
      useGraphStore.setState((s) => ({ edges: [...s.edges, e] }))
    })

    set({
      filePath: result.path,
      fileName: metadata.name || result.path.replace(/^.*[\\/]/, '').replace('.spectra', ''),
      isDirty: false,
    })
  },
}))
