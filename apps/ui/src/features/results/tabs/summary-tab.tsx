import { useSimulationStore } from '../../../stores/simulation-store'
import { useT } from '@spectra/i18n'

function formatKey(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function formatValue(value: unknown, t: (key: string) => string): string {
  if (value === null || value === undefined) return '-'
  if (typeof value === 'boolean') return value ? t('common.yes') : t('common.no')
  if (typeof value === 'number') {
    if (Number.isInteger(value)) return String(value)
    if (Math.abs(value) < 0.001 || Math.abs(value) > 1e6) return value.toExponential(4)
    return value.toPrecision(6)
  }
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return `[${value.length} ${t('common.items')}]`
  if (typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n')
  }
  return String(value)
}

export function SummaryTab() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)
  const duration = useSimulationStore((s) => s.lastRunDuration)
  const nodeTimings = useSimulationStore((s) => s.nodeTimings)

  if (!results) {
    return <Empty text={t('results.empty')} />
  }

  return (
    <div className="flex-1 overflow-y-auto p-3">
      <div className="grid grid-cols-2 gap-2 mb-3">
        <MetricCard label={t('results.summary.duration')} value={duration ? `${(duration / 1000).toFixed(2)}s` : '-'} />
        <MetricCard label={t('results.summary.nodes_executed')} value={String(nodeTimings.length)} />
      </div>

      {Object.entries(results).map(([sectionKey, sectionValue]) => {
        if (sectionValue === null || sectionValue === undefined) return null

        if (typeof sectionValue === 'object' && !Array.isArray(sectionValue)) {
          const entries = Object.entries(sectionValue as Record<string, unknown>)
          return (
            <div key={sectionKey}>
              <SectionTitle text={formatKey(sectionKey)} />
              <div className="grid grid-cols-2 gap-2 mb-3">
                {entries.map(([k, v]) => (
                  <MetricCard key={k} label={formatKey(k)} value={formatValue(v, t)} />
                ))}
              </div>
            </div>
          )
        }

        if (Array.isArray(sectionValue)) {
          return (
            <div key={sectionKey}>
              <SectionTitle text={formatKey(sectionKey)} />
              <div className="grid grid-cols-2 gap-2 mb-3">
                <MetricCard label={t('common.count')} value={`${sectionValue.length} ${t('common.items')}`} />
              </div>
            </div>
          )
        }

        return (
          <div key={sectionKey}>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <MetricCard label={formatKey(sectionKey)} value={formatValue(sectionValue, t)} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function MetricCard({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-md p-2.5" style={{ background: 'var(--bg-base)', border: '1px solid var(--border-subtle)' }}>
      <div className="text-[10px] mb-1" style={{ color: 'var(--text-muted)' }}>{label}</div>
      <div
        className={`${value.includes('\n') ? 'text-[11px]' : 'text-[16px]'} font-semibold font-mono`}
        style={{
          color: highlight ? 'var(--node-source)' : 'var(--text-primary)',
          wordBreak: 'break-all',
          whiteSpace: 'pre-wrap',
          lineHeight: 1.4,
        }}
      >
        {value}
      </div>
    </div>
  )
}

function SectionTitle({ text }: { text: string }) {
  return <div className="text-[10px] font-semibold uppercase tracking-widest mb-1.5 mt-1" style={{ color: 'var(--text-muted)' }}>{text}</div>
}

function Empty({ text }: { text: string }) {
  return <div className="flex-1 flex items-center justify-center"><p className="text-xs" style={{ color: 'var(--text-muted)' }}>{text}</p></div>
}
