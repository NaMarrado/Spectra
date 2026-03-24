import { useSimulationStore } from '../../../../stores/simulation-store'
export interface HistogramData { counts: number[]; edges: number[]; bins: number }
export function useHistogramData(): HistogramData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.histogram as HistogramData | undefined
  return d?.counts ? d : null
}
