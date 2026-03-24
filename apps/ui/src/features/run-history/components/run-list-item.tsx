import type { RunRecord } from '@spectra/run-recorder'
import { useT } from '@spectra/i18n'

interface RunListItemProps {
  run: RunRecord
  active: boolean
  onClick: () => void
}

export function RunListItem({ run, active, onClick }: RunListItemProps) {
  const { t } = useT()
  const time = new Date(run.timestamp).toLocaleTimeString()
  const duration = (run.duration / 1000).toFixed(2)

  return (
    <div
      className="flex items-center gap-3 px-3 py-2 cursor-pointer text-[11.5px]"
      style={{
        background: active ? 'var(--bg-hover)' : 'transparent',
        borderBottom: '1px solid var(--border-subtle)',
      }}
      onClick={onClick}
    >
      <span
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ background: run.status === 'completed' ? 'var(--success)' : 'var(--error)' }}
      />
      <span style={{ color: 'var(--text-secondary)' }}>{time}</span>
      <span className="font-mono" style={{ color: 'var(--text-muted)' }}>{duration}s</span>
      <span className="font-mono" style={{ color: 'var(--text-muted)' }}>{run.nodeCount}N</span>
      <div className="flex-1" />
      {run.status === 'failed' && (
        <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(239,68,68,0.15)', color: 'var(--error)' }}>
          {t('common.error')}
        </span>
      )}
    </div>
  )
}
