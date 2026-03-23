import { useEffect, useRef } from 'react'
import { useGraphStore } from '../stores/graph-store'
import { useWorkspaceStore } from '../stores/workspace-store'
import { useSimulationStore } from '../stores/simulation-store'

const WORKSPACES_KEY = 'spectra:workspaces'
const DEBOUNCE_MS = 500

export function useAutosave() {
  const nodes = useGraphStore((s) => s.nodes)
  const edges = useGraphStore((s) => s.edges)
  const workspaces = useWorkspaceStore((s) => s.workspaces)
  const activeId = useWorkspaceStore((s) => s.activeId)
  const timeout = useRef<ReturnType<typeof setTimeout>>(null)
  const restored = useRef(false)

  // Restore on load
  useEffect(() => {
    if (restored.current) return
    restored.current = true

    const saved = localStorage.getItem(WORKSPACES_KEY)
    if (!saved) return

    try {
      const data = JSON.parse(saved)
      if (data.workspaces && data.workspaces.length > 0) {
        const ws = data.workspaces[0]
        if (ws.nodes && ws.nodes.length > 0) {
          ws.nodes.forEach((n: unknown) => useGraphStore.getState().addNode(n as Parameters<typeof useGraphStore.getState>['addNode'] extends (...args: infer A) => unknown ? A[0] : never))
          if (ws.edges) {
            useGraphStore.setState((s) => ({ edges: [...s.edges, ...ws.edges] }))
          }
          if (ws.results) {
            useSimulationStore.setState({ status: 'completed', results: ws.results, metrics: ws.metrics ?? {}, domain: ws.domain ?? 'optics' })
          }
        }

        // Restore workspace metadata
        useWorkspaceStore.setState({
          workspaces: data.workspaces.map((w: { id: string; name: string; nodes: unknown[]; edges: unknown[]; results: unknown; metrics: unknown; domain: string }) => ({
            ...w,
            nodes: w.nodes ?? [],
            edges: w.edges ?? [],
            results: w.results ?? null,
            metrics: w.metrics ?? {},
            domain: w.domain ?? null,
            isDirty: false,
          })),
          activeId: data.activeId ?? data.workspaces[0].id,
        })
      }
    } catch (e) {
      console.warn('Autosave restore failed:', e)
      localStorage.removeItem(WORKSPACES_KEY)
    }
  }, [])

  // Save on change
  useEffect(() => {
    if (!restored.current) return
    if (timeout.current) clearTimeout(timeout.current)

    timeout.current = setTimeout(() => {
      // Save current graph into active workspace first
      useWorkspaceStore.getState().saveCurrentToWorkspace()
      const state = useWorkspaceStore.getState()
      localStorage.setItem(WORKSPACES_KEY, JSON.stringify({
        workspaces: state.workspaces,
        activeId: state.activeId,
      }))
    }, DEBOUNCE_MS)

    return () => {
      if (timeout.current) clearTimeout(timeout.current)
    }
  }, [nodes, edges, workspaces, activeId])

  // Warn before closing
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [])
}
