import { useSimulationStore } from '../../../../stores/simulation-store'
export interface WignerData { xvec: number[]; yvec: number[]; W: number[][] }
export function useWignerData(): WignerData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.wigner as WignerData | undefined
  return d?.W ? d : null
}
