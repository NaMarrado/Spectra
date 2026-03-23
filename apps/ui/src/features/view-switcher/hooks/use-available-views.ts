import { useEffect } from 'react'
import { useSimulationStore } from '../../../stores/simulation-store'
import { useViewerStore } from '../../../stores/viewer-store'
import { VIEW_DEFINITIONS } from '../../viewers/types/viewer-types'

export function useAvailableViews() {
  const results = useSimulationStore((s) => s.results)
  const setAvailableViews = useViewerStore((s) => s.setAvailableViews)

  useEffect(() => {
    if (!results) {
      setAvailableViews([])
      return
    }

    const available = VIEW_DEFINITIONS
      .filter((v) => {
        if (v.universal) return true
        if (v.detectKey && (results as Record<string, unknown>)[v.detectKey]) return true
        return false
      })
      .map((v) => v.id)

    setAvailableViews(available)
  }, [results, setAvailableViews])
}
