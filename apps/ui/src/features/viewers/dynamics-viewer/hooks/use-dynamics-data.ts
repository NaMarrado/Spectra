import { useSimulationStore } from '../../../../stores/simulation-store'

export interface DynamicsData {
  populations: Record<string, number>[]
  num_states: number
  t_max: number
  type?: string
}

export function useDynamicsData(): DynamicsData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.dynamics as DynamicsData | undefined
  if (!d || !d.populations) return null
  return d
}
