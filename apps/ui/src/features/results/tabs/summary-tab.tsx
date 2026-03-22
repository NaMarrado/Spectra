import { useSimulationStore } from '../../../stores/simulation-store'
import { useT } from '@spectra/i18n'

export function SummaryTab() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)
  const metrics = useSimulationStore((s) => s.metrics)
  const domain = useSimulationStore((s) => s.domain)
  const duration = useSimulationStore((s) => s.lastRunDuration)
  const nodeTimings = useSimulationStore((s) => s.nodeTimings)

  const electrical = results?.electrical as { efficiency_pct: number; power_W_m2: number; Jsc_mA_cm2: number; Voc_V: number; FF: number; power_2m2_panel_W: number } | undefined
  const cost = results?.cost as { total_power_W: number; daily_kWh: number; monthly_kWh: number; yearly_kWh: number; daily_savings: number; monthly_savings: number; yearly_savings: number; currency: string; roi_years: number; region: string; estimated_panel_cost: number } | undefined
  const profit = results?.profitability as { total_upfront: number; yearly_net_profit: number; lifetime_profit: number; roi_years: number; lifespan_years: number; profitable: boolean; currency: string; yearly_savings: number; yearly_maintenance: number } | undefined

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

      {electrical && (
        <>
          <SectionTitle text={t('results.summary.electrical')} />
          <div className="grid grid-cols-2 gap-2 mb-3">
            <MetricCard label={t('results.summary.efficiency')} value={`${electrical.efficiency_pct}%`} highlight />
            <MetricCard label={t('results.summary.power')} value={`${electrical.power_W_m2} W/m\u00B2`} highlight />
            <MetricCard label={t('results.summary.jsc')} value={`${electrical.Jsc_mA_cm2} mA/cm\u00B2`} />
            <MetricCard label={t('results.summary.voc')} value={`${electrical.Voc_V} V`} />
            <MetricCard label={t('results.summary.ff')} value={`${(electrical.FF * 100).toFixed(1)}%`} />
            <MetricCard label={t('results.summary.panel_2m2')} value={`${electrical.power_2m2_panel_W} W`} />
          </div>
        </>
      )}

      {cost && (
        <>
          <SectionTitle text={`${t('results.summary.cost')} (${cost.region})`} />
          <div className="grid grid-cols-2 gap-2 mb-3">
            <MetricCard label={t('results.summary.yearly_savings')} value={`${cost.yearly_savings} ${cost.currency}`} highlight />
            <MetricCard label={t('results.summary.monthly_savings')} value={`${cost.monthly_savings} ${cost.currency}`} />
            <MetricCard label={t('results.summary.yearly_kwh')} value={`${cost.yearly_kWh} kWh`} />
            <MetricCard label={t('results.summary.daily_kwh')} value={`${cost.daily_kWh} kWh`} />
            <MetricCard label={t('results.summary.panel_cost')} value={`${cost.estimated_panel_cost} ${cost.currency}`} />
            <MetricCard label={t('results.summary.roi')} value={`${cost.roi_years} ${t('results.summary.years')}`} />
          </div>
        </>
      )}

      {profit && (
        <>
          <SectionTitle text={t('results.summary.profitability')} />
          <div className="grid grid-cols-2 gap-2 mb-3">
            <MetricCard
              label={t('results.summary.lifetime_profit')}
              value={`${profit.lifetime_profit} ${profit.currency}`}
              highlight={profit.profitable}
            />
            <MetricCard label={t('results.summary.real_roi')} value={`${profit.roi_years} ${t('results.summary.years')}`} />
            <MetricCard label={t('results.summary.upfront_cost')} value={`${profit.total_upfront} ${profit.currency}`} />
            <MetricCard label={t('results.summary.yearly_net')} value={`${profit.yearly_net_profit} ${profit.currency}`} />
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
