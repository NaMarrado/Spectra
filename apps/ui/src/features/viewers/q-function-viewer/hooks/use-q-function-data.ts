import { useSimulationStore } from '../../../../stores/simulation-store'
export interface QFunctionData { xvec: number[]; yvec: number[]; Q: number[][] }
export function useQFunctionData(): QFunctionData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.q_function as QFunctionData | undefined
  return d?.Q ? d : null
}
