import { useT } from '@spectra/i18n'
import { useSummaryMetrics } from '../hooks/use-summary-metrics'
import { MetricCard } from './metric-card'
import { MetricSection } from './metric-section'

export function SummaryViewer() {
  const { t } = useT()
  const { results, metrics, domain, duration, nodeTimings, electrical, cost, profit } = useSummaryMetrics()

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

      {(domain === 'optics' || domain === 'mixed') && (
        <>
          <MetricSection title={t('results.summary.optics')}>
            <MetricCard label={t('results.summary.avg_absorption')} value={metrics.avg_absorption ? `${metrics.avg_absorption}%` : '-'} highlight />
            <MetricCard label={t('results.summary.peak_absorption')} value={metrics.peak_absorption ? `${metrics.peak_absorption}%` : '-'} />
            <MetricCard label={t('results.summary.peak_wavelength')} value={metrics.peak_wavelength ? `${metrics.peak_wavelength}nm` : '-'} />
            <MetricCard label={t('results.summary.vs_silicon')} value={metrics.vs_silicon ? `${metrics.vs_silicon}x` : '-'} />
          </MetricSection>
          <MetricSection title={t('results.summary.band_breakdown')}>
            <MetricCard label={t('results.summary.band_uv')} value={metrics.uv_absorption ? `${metrics.uv_absorption}%` : '-'} />
            <MetricCard label={t('results.summary.band_visible')} value={metrics.vis_absorption ? `${metrics.vis_absorption}%` : '-'} />
            <MetricCard label={t('results.summary.band_nir')} value={metrics.nir_absorption ? `${metrics.nir_absorption}%` : '-'} />
            <MetricCard label={t('results.summary.band_ir')} value={metrics.ir_absorption ? `${metrics.ir_absorption}%` : '-'} />
          </MetricSection>
        </>
      )}

      {(domain === 'quantum' || domain === 'mixed') && (
        <MetricSection title={t('results.summary.quantum')}>
          <MetricCard label={t('results.summary.transport_efficiency')} value={metrics.transport_efficiency ? `${metrics.transport_efficiency}%` : '-'} highlight />
          <MetricCard label={t('results.summary.sink_population')} value={metrics.sink_population ? `${metrics.sink_population}%` : '-'} />
        </MetricSection>
      )}

      {electrical && (
        <MetricSection title={t('results.summary.electrical')}>
          <MetricCard label={t('results.summary.efficiency')} value={`${electrical.efficiency_pct}%`} highlight />
          <MetricCard label={t('results.summary.power')} value={`${electrical.power_W_m2} W/m\u00B2`} highlight />
          <MetricCard label={t('results.summary.jsc')} value={`${electrical.Jsc_mA_cm2} mA/cm\u00B2`} />
          <MetricCard label={t('results.summary.voc')} value={`${electrical.Voc_V} V`} />
          <MetricCard label={t('results.summary.ff')} value={`${(electrical.FF * 100).toFixed(1)}%`} />
          <MetricCard label={t('results.summary.panel_2m2')} value={`${electrical.power_2m2_panel_W} W`} />
        </MetricSection>
      )}

      {cost && (
        <MetricSection title={t('results.summary.revenue')}>
          <MetricCard label={t('results.summary.yearly_revenue')} value={`${cost.yearly_revenue} ${cost.currency}`} highlight />
          <MetricCard label={t('results.summary.monthly_revenue')} value={`${cost.monthly_revenue} ${cost.currency}`} />
        </MetricSection>
      )}

      {profit && (
        <MetricSection title={t('results.summary.profitability')}>
          <MetricCard label={t('results.summary.lifetime_profit')} value={`${profit.lifetime_profit} ${profit.currency}`} highlight={profit.profitable} />
          <MetricCard label={t('results.summary.real_roi')} value={`${profit.roi_years} ${t('results.summary.years')}`} />
          <MetricCard label={t('results.summary.upfront_cost')} value={`${profit.total_upfront} ${profit.currency}`} />
          <MetricCard label={t('results.summary.yearly_net')} value={`${profit.yearly_net_profit} ${profit.currency}`} />
        </MetricSection>
      )}

      {(domain === 'chemistry' || domain === 'mixed') && (
        <MetricSection title={t('results.summary.chemistry')}>
          <MetricCard label={t('results.summary.delta_g')} value={metrics.delta_G ? String(metrics.delta_G) : '-'} />
          <MetricCard label={t('results.summary.k_eq')} value={metrics.K_eq ? String(metrics.K_eq) : '-'} />
        </MetricSection>
      )}
    </div>
  )
}
