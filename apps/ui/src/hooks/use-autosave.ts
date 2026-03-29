import { useEffect, useRef, useCallback } from 'react'
import { useGraphStore } from '../stores/graph-store'
import { useWorkspaceStore } from '../stores/workspace-store'
import { useSimulationStore } from '../stores/simulation-store'

const WORKSPACES_KEY = 'spectra:workspaces'
const AUTOSAVE_INTERVAL = 5000
const DEBOUNCE_MS = 500

export function saveToLocalStorage() {
  useWorkspaceStore.getState().saveCurrentToWorkspace()
  const state = useWorkspaceStore.getState()
  localStorage.setItem(WORKSPACES_KEY, JSON.stringify({
    workspaces: state.workspaces,
    activeId: state.activeId,
  }))
}

export function useAutosave() {
  const nodes = useGraphStore((s) => s.nodes)
  const edges = useGraphStore((s) => s.edges)
  const workspaces = useWorkspaceStore((s) => s.workspaces)
  const activeId = useWorkspaceStore((s) => s.activeId)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null)
  const restored = useRef(false)

  const save = useCallback(() => saveToLocalStorage(), [])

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

  // Debounce save on change
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(save, DEBOUNCE_MS)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [nodes, edges, workspaces, activeId, save])

  // Interval save every 5s
  useEffect(() => {
    const interval = setInterval(save, AUTOSAVE_INTERVAL)
    return () => clearInterval(interval)
  }, [save])

  // Ctrl+S — both IPC (Electron intercept) and keyboard (fallback)
  useEffect(() => {
    const w = window as unknown as { spectra?: { onShortcut?: (s: string, cb: () => void) => () => void } }
    const cleanup = w.spectra?.onShortcut?.('save', save)

    const keyHandler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        save()
      }
    }
    window.addEventListener('keydown', keyHandler)

    return () => {
      if (typeof cleanup === 'function') cleanup()
      window.removeEventListener('keydown', keyHandler)
    }
  }, [save])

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
