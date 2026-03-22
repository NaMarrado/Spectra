import { useSimulationStore } from '../../../stores/simulation-store'
import { useT } from '@spectra/i18n'

export function SummaryTab() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)
  const metrics = useSimulationStore((s) => s.metrics)
  const domain = useSimulationStore((s) => s.domain)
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

      {(domain === 'optics' || domain === 'mixed') && (
        <>
          <SectionTitle text={t('results.summary.optics')} />
          <div className="grid grid-cols-2 gap-2 mb-3">
            <MetricCard label={t('results.summary.avg_absorption')} value={metrics.avg_absorption ? `${metrics.avg_absorption}%` : '-'} highlight />
            <MetricCard label={t('results.summary.peak_absorption')} value={metrics.peak_absorption ? `${metrics.peak_absorption}%` : '-'} />
            <MetricCard label={t('results.summary.peak_wavelength')} value={metrics.peak_wavelength ? `${metrics.peak_wavelength}nm` : '-'} />
            <MetricCard label={t('results.summary.vs_silicon')} value={metrics.vs_silicon ? `${metrics.vs_silicon}x` : '-'} />
          </div>
          <SectionTitle text={t('results.summary.band_breakdown')} />
          <div className="grid grid-cols-2 gap-2 mb-3">
            <MetricCard label="UV (300-400nm)" value={metrics.uv_absorption ? `${metrics.uv_absorption}%` : '-'} />
            <MetricCard label="Visible (400-700nm)" value={metrics.vis_absorption ? `${metrics.vis_absorption}%` : '-'} />
            <MetricCard label="NIR (700-1400nm)" value={metrics.nir_absorption ? `${metrics.nir_absorption}%` : '-'} />
            <MetricCard label="IR (1400nm+)" value={metrics.ir_absorption ? `${metrics.ir_absorption}%` : '-'} />
          </div>
        </>
      )}

      {(domain === 'quantum' || domain === 'mixed') && (
        <>
          <SectionTitle text={t('results.summary.quantum')} />
          <div className="grid grid-cols-2 gap-2 mb-3">
            <MetricCard label={t('results.summary.transport_efficiency')} value={metrics.transport_efficiency ? `${metrics.transport_efficiency}%` : '-'} highlight />
            <MetricCard label={t('results.summary.sink_population')} value={metrics.sink_population ? `${metrics.sink_population}%` : '-'} />
          </div>
        </>
      )}

      {(domain === 'chemistry' || domain === 'mixed') && (
        <>
          <SectionTitle text={t('results.summary.chemistry')} />
          <div className="grid grid-cols-2 gap-2 mb-3">
            <MetricCard label="\u0394G (kJ/mol)" value={metrics.delta_G ? String(metrics.delta_G) : '-'} />
            <MetricCard label="K\u2091\u2091" value={metrics.K_eq ? String(metrics.K_eq) : '-'} />
          </div>
        </>
      )}
    </div>
  )
}

function MetricCard({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-md p-2.5" style={{ background: 'var(--bg-base)', border: '1px solid var(--border-subtle)' }}>
      <div className="text-[10px] mb-1" style={{ color: 'var(--text-muted)' }}>{label}</div>
      <div
        className="text-[16px] font-semibold font-mono"
        style={{ color: highlight ? 'var(--node-source)' : 'var(--text-primary)' }}
      >
        {value}
      </div>
    </div>
  )
}

function SectionTitle({ text }: { text: string }) {
  return <div className="text-[10px] font-semibold uppercase tracking-widest mb-1.5" style={{ color: 'var(--text-muted)' }}>{text}</div>
}

function Empty({ text }: { text: string }) {
  return <div className="flex-1 flex items-center justify-center"><p className="text-xs" style={{ color: 'var(--text-muted)' }}>{text}</p></div>
}
