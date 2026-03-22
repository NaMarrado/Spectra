import { useState, useEffect } from 'react'
import { getRuns, onRunsChange, type RunRecord } from '@spectra/run-recorder'
import { useSimulationStore } from '../../../stores/simulation-store'
import { RunListItem } from './run-list-item'
import { useT } from '@spectra/i18n'

export function RunHistoryPanel() {
  const { t } = useT()
  const [runs, setRuns] = useState<RunRecord[]>(getRuns())
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null)
  const completeRun = useSimulationStore((s) => s.completeRun)

  useEffect(() => {
    return onRunsChange(() => setRuns([...getRuns()]))
  }, [])

  const handleRunClick = (run: RunRecord) => {
    setSelectedRunId(run.id)
    if (run.results) {
      completeRun(run.results, run.duration)
    }
  }

  if (runs.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t('results.run_log.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {runs.map((run) => (
        <RunListItem
          key={run.id}
          run={run}
          active={selectedRunId === run.id}
          onClick={() => handleRunClick(run)}
        />
      ))}
    </div>
  )
}
