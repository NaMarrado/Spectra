import { useT } from '@spectra/i18n'
import type { RunRecord } from '@spectra/run-recorder'

interface RunListItemProps {
  run: RunRecord
  active: boolean
  onClick: () => void
}

export function RunListItem({ run, active, onClick }: RunListItemProps) {
  const { t } = useT()
  const time = new Date(run.timestamp).toLocaleTimeString()
  const durationSec = run.duration ? (run.duration / 1000).toFixed(2) : '-'

  return (
    <button
      className="w-full text-left px-3 py-2 rounded-md"
      style={{
        background: active ? 'var(--bg-hover)' : 'transparent',
        border: active ? '1px solid var(--border-default)' : '1px solid transparent',
      }}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono" style={{ color: 'var(--text-primary)' }}>{time}</span>
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: run.status === 'completed' ? 'var(--success)' : 'var(--error)' }}
        />
      </div>
      <div className="flex items-center gap-2 mt-0.5">
        <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{run.nodeCount} {t('viewer.run_list.nodes')}</span>
        <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{durationSec}s</span>
      </div>
    </button>
  )
}
