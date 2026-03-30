import { useMemo } from 'react'
import { useSimulationStore } from '../../../../stores/simulation-store'

export interface KineticsData {
  data: { time: number; [species: string]: number }[]
  speciesNames: string[]
}

export function useKineticsData(): KineticsData | null {
  const results = useSimulationStore((s) => s.results)
  return useMemo(() => {
    const raw = results?.concentration as { time: number; [k: string]: number }[] | undefined
    if (!raw || raw.length === 0) return null
    const speciesNames = Object.keys(raw[0]).filter((k) => k !== 'time')
    return { data: raw, speciesNames }
  }, [results])
}
