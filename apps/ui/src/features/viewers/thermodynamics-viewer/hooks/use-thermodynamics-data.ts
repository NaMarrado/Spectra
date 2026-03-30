import { useSimulationStore } from '../../../../stores/simulation-store'

export interface ThermodynamicsData {
  delta_H_kJ: number
  delta_S_kJ_K: number
  delta_G_kJ: number
  K_equilibrium: number
  temperature_K: number
  spontaneous: boolean
}

export function useThermodynamicsData(): ThermodynamicsData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.thermodynamics as ThermodynamicsData | undefined
  if (!d || d.delta_G_kJ === undefined) return null
  return d
}
