import { useSimulationStore } from '../../../../stores/simulation-store'
export interface MatrixResultData { data: number[][] | number[]; shape: number[] }
export function useMatrixData(): MatrixResultData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.matrix_result as MatrixResultData | undefined
  return d?.data ? d : null
}
