import { useState, useMemo, useCallback } from 'react'
import type { NodeTypeDefinition } from '@spectra/graph-engine'

const ALL_DOMAINS = ['quantum', 'optics', 'chemistry', 'numpy'] as const
type Domain = (typeof ALL_DOMAINS)[number]

const ALWAYS_VISIBLE_PREFIXES = ['utility', '__']

function getDomain(node: NodeTypeDefinition): string | null {
  if (node.id.startsWith('__')) return null
  const prefix = node.id.split('.')[0]
  if (ALWAYS_VISIBLE_PREFIXES.includes(prefix)) return null
  return prefix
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
      const domain = getDomain(n)
      return domain === null || active.has(domain)
    })
  }, [allNodes, active, isAll])

  const domainCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const d of ALL_DOMAINS) counts[d] = 0
    for (const n of allNodes) {
      const d = getDomain(n)
      if (d && d in counts) counts[d]++
    }
    return counts
  }, [allNodes])

  return { active, isAll, toggleDomain, setAll, filtered, domainCounts, domains: ALL_DOMAINS }
}
