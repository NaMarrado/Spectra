import { useSimulationStore } from '../../../../stores/simulation-store'
export interface CorrelationData { taulist: number[]; real: number[]; imag: number[]; type?: string }
export function useCorrelationData(): CorrelationData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.correlation as CorrelationData | undefined
  return d?.taulist ? d : null
}
