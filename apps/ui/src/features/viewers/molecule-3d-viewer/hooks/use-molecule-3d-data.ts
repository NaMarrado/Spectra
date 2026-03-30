import { useMemo } from 'react'
import { useSimulationStore } from '../../../../stores/simulation-store'

export interface Molecule3dData {
  sdf: string | undefined
  formula: string
  hasData: boolean
}

export function useMolecule3dData(): Molecule3dData | null {
  const results = useSimulationStore((s) => s.results)
  return useMemo(() => {
    const mol = results?.molecule as Record<string, unknown> | undefined
    if (!mol) return null
    return {
      sdf: mol.mol_sdf_3d as string | undefined,
      formula: (mol.formula || mol.name || '') as string,
      hasData: !!mol.mol_sdf_3d,
    }
  }, [results])
}
