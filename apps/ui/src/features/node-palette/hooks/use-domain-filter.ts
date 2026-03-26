import { useState, useMemo, useCallback } from 'react'
import type { NodeTypeDefinition } from '@spectra/graph-engine'

function getDomains(node: NodeTypeDefinition): string[] {
  return node.tags ?? []
}

export function useDomainFilter(allNodes: NodeTypeDefinition[]) {
  const allDomains = useMemo(() => {
    const set = new Set<string>()
    for (const n of allNodes) {
      for (const t of getDomains(n)) {
        if (t !== 'universal') set.add(t)
      }
    }
    return Array.from(set).sort()
  }, [allNodes])

  const [active, setActive] = useState<Set<string>>(() => new Set(allDomains))

  const isAll = active.size === allDomains.length && allDomains.every((d) => active.has(d))

  const toggleDomain = useCallback((domain: string) => {
    setActive((prev) => {
      const next = new Set(prev)
      if (next.has(domain)) {
        next.delete(domain)
      } else {
        next.add(domain)
      }
      return next
    })
  }, [])

  const setAll = useCallback(() => {
    setActive((prev) => {
      const full = new Set(allDomains)
      if (prev.size === full.size && allDomains.every((d) => prev.has(d))) return new Set<string>()
      return full
    })
  }, [allDomains])

  const filtered = useMemo(() => {
    if (isAll) return allNodes
    return allNodes.filter((n) => {
      const domains = getDomains(n)
      if (domains.length === 0 || domains.includes('universal')) return true
      return domains.some((d) => active.has(d))
    })
  }, [allNodes, active, isAll])

  const domainCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const d of allDomains) counts[d] = 0
    for (const n of allNodes) {
      const tags = getDomains(n)
      if (tags.includes('universal')) continue
      for (const d of tags) {
        if (d in counts) counts[d]++
      }
    }
    return counts
  }, [allNodes, allDomains])

  return { active, isAll, toggleDomain, setAll, filtered, domainCounts, domains: allDomains }
}
