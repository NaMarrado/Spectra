import { useState, useMemo } from 'react'
import type { NodeTypeDefinition } from '@spectra/graph-engine'

export function usePaletteSearch(allNodes: NodeTypeDefinition[]) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!query.trim()) return allNodes
    const lower = query.toLowerCase()
    return allNodes.filter(
      (n) => n.name.toLowerCase().includes(lower) || n.id.toLowerCase().includes(lower)
    )
  }, [allNodes, query])

  return { query, setQuery, filtered }
}
