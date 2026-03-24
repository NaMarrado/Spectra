import { useSimulationStore } from '../../../../stores/simulation-store'

export interface QuantumStateData { type: string; dims: number[][]; shape: number[]; data_real: number[][]; data_imag: number[][] }

export function useQuantumStateData(): QuantumStateData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.quantum_state as QuantumStateData | undefined
  if (!d || !d.data_real) return null
  return d
}
