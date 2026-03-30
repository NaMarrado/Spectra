import { useSimulationStore } from '../../../../stores/simulation-store'

export interface SpeciesEntry {
  formula?: string
  name?: string
  stoichiometry?: number
  phase?: string
  [key: string]: unknown
}

export interface ReactionData {
  reactants: SpeciesEntry[]
  products: SpeciesEntry[]
  rate_forward?: number
  rate_reverse?: number
  activation_energy?: number
}

export function useReactionData(): ReactionData | null {
  const results = useSimulationStore((s) => s.results)
  const d = results?.reaction as ReactionData | undefined
  if (!d || (!d.reactants && !d.products)) return null
  return d
}
