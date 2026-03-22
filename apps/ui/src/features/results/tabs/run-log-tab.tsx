import { useSimulationStore } from '../../../stores/simulation-store'
import { useT } from '@spectra/i18n'

export function RunLogTab() {
  const { t } = useT()
  const nodeTimings = useSimulationStore((s) => s.nodeTimings)
  const status = useSimulationStore((s) => s.status)
  const error = useSimulationStore((s) => s.error)
  const duration = useSimulationStore((s) => s.lastRunDuration)

  if (nodeTimings.length === 0) {
    return <div className="flex-1 flex items-center justify-center"><p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t('results.run_log.empty')}</p></div>
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-2.5 text-[11px]" style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}>
        {t('results.run_log.total')}: <span className="font-mono" style={{ color: 'var(--text-primary)' }}>{duration ? `${(duration / 1000).toFixed(2)}s` : '-'}</span>
        {' '} | {t('results.run_log.status')}: <span style={{ color: status === 'completed' ? 'var(--success)' : status === 'failed' ? 'var(--error)' : 'var(--text-muted)' }}>{status}</span>
      </div>
      {error && (
        <div className="p-2.5 text-[11px]" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--error)', borderBottom: '1px solid var(--border-subtle)' }}>
          {error}
        </div>
      )}
      {nodeTimings.map((t, i) => (
        <div key={i} className="flex items-center gap-2 px-2.5 py-1.5 text-[11px]" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: t.status === 'completed' ? 'var(--success)' : 'var(--error)' }} />
          <span className="font-mono" style={{ color: 'var(--text-muted)' }}>{String(i + 1).padStart(2, '0')}</span>
          <span style={{ color: 'var(--text-secondary)' }}>{t.handler}</span>
          <div className="flex-1" />
          <span className="font-mono" style={{ color: 'var(--text-primary)' }}>{t.duration_ms}ms</span>
        </div>
      ))}
    </div>
  )
}
