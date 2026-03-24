import { useSimulationStore } from '../../../../stores/simulation-store'
export interface FitResultData { x: number[]; fitted_data: number[]; residuals: number[]; coefficients: number[]; r_squared: number }
export function useFitData(): FitResultData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.fit as FitResultData | undefined
  return d?.fitted_data ? d : null
}
