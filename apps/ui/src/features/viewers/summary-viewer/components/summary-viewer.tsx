import { useT } from '@spectra/i18n'
import { useSummaryMetrics } from '../hooks/use-summary-metrics'
import { MetricCard } from './metric-card'
import { MetricSection } from './metric-section'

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

export function SummaryViewer() {
  const { t } = useT()
  const { results, duration, nodeTimings } = useSummaryMetrics()

  if (!results) {
    return (
      <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-6" style={{ background: 'var(--bg-base)' }}>
      <MetricSection title={t('results.summary.duration')}>
        <MetricCard label={t('results.summary.duration')} value={duration ? `${(duration / 1000).toFixed(2)}s` : '-'} />
        <MetricCard label={t('results.summary.nodes_executed')} value={String(nodeTimings.length)} />
      </MetricSection>

      {Object.entries(results).map(([sectionKey, sectionValue]) => {
        if (sectionValue === null || sectionValue === undefined) return null

        if (typeof sectionValue === 'object' && !Array.isArray(sectionValue)) {
          const entries = Object.entries(sectionValue as Record<string, unknown>)
          return (
            <MetricSection key={sectionKey} title={formatKey(sectionKey)}>
              {entries.map(([k, v]) => (
                <MetricCard key={k} label={formatKey(k)} value={formatValue(v, t)} />
              ))}
            </MetricSection>
          )
        }

        if (Array.isArray(sectionValue)) {
          return (
            <MetricSection key={sectionKey} title={formatKey(sectionKey)}>
              <MetricCard label={t('viewers.summary.data_points')} value={`${sectionValue.length}`} />
            </MetricSection>
          )
        }

        return (
          <MetricSection key={sectionKey} title={formatKey(sectionKey)}>
            <MetricCard label={formatKey(sectionKey)} value={formatValue(sectionValue, t)} />
          </MetricSection>
        )
      })}
    </div>
  )
}
