import { useSimulationStore } from '../../../../stores/simulation-store'
export interface FloquetViewData { energies: number[]; T: number }
export function useFloquetData(): FloquetViewData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.floquet as FloquetViewData | undefined
  return d?.energies ? d : null
}
