import { useMemo } from 'react'
import { useSimulationStore } from '../../../../stores/simulation-store'

export interface ElectricalData {
  efficiency_pct: number
  power_W_m2: number
  Jsc_mA_cm2: number
  Voc_V: number
  FF: number
  power_2m2_panel_W: number
}

export function useElectricalData(): ElectricalData | null {
  const results = useSimulationStore((s) => s.results)

  return useMemo(() => {
    const elec = results?.electrical as ElectricalData | undefined
    if (!elec || !('efficiency_pct' in elec)) return null
    return elec
  }, [results])
}
