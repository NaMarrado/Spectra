import { useState, useEffect } from 'react'
import { getRuns, onRunsChange, type RunRecord } from '@spectra/run-recorder'

export function useRunList() {
  const [runs, setRuns] = useState<RunRecord[]>(getRuns())

  useEffect(() => {
    return onRunsChange(() => setRuns(getRuns()))
  }, [])

  return runs
}
