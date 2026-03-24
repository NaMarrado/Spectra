import { useSimulationStore } from '../../../../stores/simulation-store'
export interface FFTResultData { frequencies: number[]; magnitudes: number[]; phases: number[] }
export function useFFTData(): FFTResultData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.fft_data as FFTResultData | undefined
  return d?.frequencies ? d : null
}
