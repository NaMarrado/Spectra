import { useState, useMemo, useCallback } from 'react'
import type { NodeTypeDefinition } from '@spectra/graph-engine'

const ALL_DOMAINS = ['quantum', 'optics', 'chemistry', 'numpy', 'scipy'] as const

function getDomains(node: NodeTypeDefinition): string[] {
  return node.tags ?? []
}

export function useDomainFilter(allNodes: NodeTypeDefinition[]) {
  const [active, setActive] = useState<Set<string>>(new Set(ALL_DOMAINS))

  const isAll = active.size === ALL_DOMAINS.length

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
    setActive((prev) => prev.size === ALL_DOMAINS.length ? new Set<string>() : new Set(ALL_DOMAINS))
  }, [])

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
    for (const d of ALL_DOMAINS) counts[d] = 0
    for (const n of allNodes) {
      const tags = getDomains(n)
      if (tags.includes('universal')) continue
      for (const d of tags) {
        if (d in counts) counts[d]++
      }
    }
    return counts
  }, [allNodes])

  return { active, isAll, toggleDomain, setAll, filtered, domainCounts, domains: ALL_DOMAINS }
}
