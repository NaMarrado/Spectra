import { useMemo } from 'react'
import { useSimulationStore } from '../../../../stores/simulation-store'

export interface MoleculeData {
  [key: string]: unknown
}

export function useMoleculeData(): MoleculeData | null {
  const results = useSimulationStore((s) => s.results)
  return useMemo(() => {
    const d = results?.molecule as MoleculeData | undefined
    if (!d || (!d.formula && !d.name)) return null
    return d
  }, [results])
}
