import { useMemo } from 'react'
import { useSimulationStore } from '../../../../stores/simulation-store'

export interface SpectrumPoint {
  wavelength: number
  absorption: number
  reflection: number
}

export function useSpectrumData() {
  const results = useSimulationStore((s) => s.results)

  return useMemo(() => {
    const raw = results?.spectrum as SpectrumPoint[] | undefined
    if (!raw || raw.length === 0) return null

    const avgAbsorption = raw.reduce((s, d) => s + d.absorption, 0) / raw.length
    const peak = raw.reduce((max, d) => d.absorption > max.absorption ? d : max, raw[0])
    const minWl = raw[0].wavelength
    const maxWl = raw[raw.length - 1].wavelength

    return {
      data: raw,
      stats: {
        points: raw.length,
        avgAbsorption: Math.round(avgAbsorption * 10) / 10,
        peakAbsorption: peak.absorption,
        peakWavelength: peak.wavelength,
        rangeMin: minWl,
        rangeMax: maxWl,
      },
    }
  }, [results])
}
