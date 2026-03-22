import { useEffect, useRef } from 'react'
import { useGraphStore } from '../stores/graph-store'

const AUTOSAVE_KEY = 'spectra:autosave'
const DEBOUNCE_MS = 500

export function useAutosave() {
  const nodes = useGraphStore((s) => s.nodes)
  const edges = useGraphStore((s) => s.edges)
  const addNode = useGraphStore((s) => s.addNode)
  const timeout = useRef<ReturnType<typeof setTimeout>>(null)
  const restored = useRef(false)

  useEffect(() => {
    if (restored.current) return
    restored.current = true

    const saved = localStorage.getItem(AUTOSAVE_KEY)
    if (!saved) return

    try {
      const data = JSON.parse(saved)
      if (data.nodes && Array.isArray(data.nodes) && data.nodes.length > 0) {
        data.nodes.forEach((n: unknown) => addNode(n as Parameters<typeof addNode>[0]))
        if (data.edges && Array.isArray(data.edges)) {
          useGraphStore.setState((s) => ({ edges: [...s.edges, ...data.edges] }))
        }
      }
    } catch {}
  }, [addNode])

  useEffect(() => {
    if (!restored.current) return
    if (timeout.current) clearTimeout(timeout.current)

    timeout.current = setTimeout(() => {
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ nodes, edges }))
    }, DEBOUNCE_MS)

    return () => {
      if (timeout.current) clearTimeout(timeout.current)
    }
  }, [nodes, edges])
}
