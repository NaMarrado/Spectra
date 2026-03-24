import { useSimulationStore } from '../../../../stores/simulation-store'
export interface PowerSpectrumData { wlist: number[]; spectrum: number[] }
export function usePowerSpectrumData(): PowerSpectrumData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.spectrum_result as PowerSpectrumData | undefined
  return d?.wlist ? d : null
}
