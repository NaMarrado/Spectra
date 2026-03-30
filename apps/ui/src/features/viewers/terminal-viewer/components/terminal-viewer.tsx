import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { useSimulationStore, type NodeLog } from '../../../../stores/simulation-store'

const LEVEL_STYLES: Record<string, { icon: string; color: string }> = {
  info: { icon: '\u25B6', color: 'var(--text-secondary)' },
  warn: { icon: '\u26A0', color: 'var(--warning)' },
  error: { icon: '\u2717', color: 'var(--error)' },
  debug: { icon: '\u00B7', color: 'var(--text-muted)' },
}

function formatTimestamp(ts: number): string {
  if (!ts) return ''
  const d = new Date(ts * 1000)
  return d.toLocaleTimeString('en-GB', { hour12: false, fractionalSecondDigits: 3 })
}

export function TerminalViewer() {
  const { t } = useT()
  const nodeLogs = useSimulationStore((s) => s.nodeLogs)
  const status = useSimulationStore((s) => s.status)

  const allLogs = useMemo(() => {
    const logs: (NodeLog & { nodeId: string })[] = []
    for (const [nodeId, entries] of Object.entries(nodeLogs)) {
      for (const entry of entries) {
        logs.push({ ...entry, nodeId: entry.nodeId ?? nodeId })
      }
    }
    logs.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))
    return logs
  }, [nodeLogs])

  if (status === 'idle' || allLogs.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.terminal.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto font-mono text-[12px] p-4" style={{ background: 'var(--bg-abyss)' }}>
      {allLogs.map((entry, i) => {
        const style = LEVEL_STYLES[entry.level] || LEVEL_STYLES.info
        return (
          <div key={i} className="flex gap-2 py-0.5 leading-relaxed" style={{ color: style.color }}>
            <span className="shrink-0 opacity-40" style={{ color: 'var(--text-muted)' }}>
              {formatTimestamp(entry.timestamp)}
            </span>
            <span className="shrink-0 w-[120px] truncate" style={{ color: 'var(--text-muted)' }}>
              [{entry.handler || entry.nodeId}]
            </span>
            <span className="shrink-0">{style.icon}</span>
            <span style={{ color: style.color, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
              {entry.message}
            </span>
          </div>
        )
      })}
    </div>
  )
}
