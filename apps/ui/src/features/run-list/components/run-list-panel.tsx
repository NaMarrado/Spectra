import { useState } from 'react'
import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'
import { useRunList } from '../hooks/use-run-list'
import { RunListItem } from './run-list-item'
import type { RunRecord } from '@spectra/run-recorder'

interface RunListPanelProps {
  onCollapse?: () => void
}

export function RunListPanel({ onCollapse }: RunListPanelProps) {
  const { t } = useT()
  const runs = useRunList()
  const [activeRunId, setActiveRunId] = useState<string | null>(null)
  const completeRun = useSimulationStore((s) => s.completeRun)

  const handleSelectRun = (run: RunRecord) => {
    setActiveRunId(run.id)
    if (run.results) {
      completeRun(run.results as Record<string, unknown>, run.duration)
    }
  }

  return (
    <div className="flex flex-col overflow-hidden h-full select-none" style={{ background: 'var(--bg-deep)' }}>
      <div className="flex items-center justify-between px-3 pt-2 pb-1" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        {onCollapse && (
          <button onClick={onCollapse} className="text-[9px] px-1" style={{ color: 'var(--text-muted)' }}>{'\u25C0'}</button>
        )}
        <h3 className="text-[10.5px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          {t('viewer.run_list.title')}
        </h3>
      </div>
      <div className="flex-1 overflow-y-auto p-1.5 space-y-1">
        {runs.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{t('viewer.run_list.empty')}</p>
          </div>
        ) : (
          runs.map((run) => (
            <RunListItem
              key={run.id}
              run={run}
              active={activeRunId === run.id}
              onClick={() => handleSelectRun(run)}
            />
          ))
        )}
      </div>
    </div>
  )
}
