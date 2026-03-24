import { useT } from '@spectra/i18n'
import { useProfitabilityData } from '../../viewers/profitability-viewer/hooks/use-profitability-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function ProfitabilityDetail() {
  const { t } = useT()
  const profData = useProfitabilityData()

  if (!profData) return null

  const { profit } = profData

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.increment_yr')} />

        <SectionLabel text={t('viewer_detail.financial_summary')} />
        <DetailRow label={t('results.summary.lifetime_profit')} value={`${profit.lifetime_profit.toLocaleString()} ${profit.currency}`} highlight={profit.profitable} />
        <DetailRow label={t('results.summary.real_roi')} value={`${profit.roi_years} ${t('results.summary.years')}`} />

        <SectionLabel text={t('viewer_detail.cashflow')} />
        <DetailRow label={t('results.summary.upfront_cost')} value={`${profit.total_upfront.toLocaleString()} ${profit.currency}`} />
        <DetailRow label={t('results.summary.yearly_revenue')} value={`${profit.yearly_revenue.toLocaleString()} ${profit.currency}`} />
        <DetailRow label={t('viewer_detail.yearly_costs')} value={`${profit.yearly_costs.toLocaleString()} ${profit.currency}`} />
        <DetailRow label={t('results.summary.yearly_net')} value={`${profit.yearly_net_profit.toLocaleString()} ${profit.currency}`} />
        <DetailRow label={t('viewer_detail.lifespan')} value={`${profit.lifespan_years} ${t('results.summary.years')}`} />

        {profit.cost_breakdown && profit.cost_breakdown.length > 0 && (
          <>
            <SectionLabel text={t('viewer_detail.cost_items')} />
            {profit.cost_breakdown.map((item: { name?: string; amount: number; frequency: string }, i: number) => (
              <DetailRow key={i} label={item.name || `${t('viewer_detail.item')} ${i + 1}`} value={`${item.amount.toLocaleString()} ${profit.currency} (${t(`viewer_detail.frequency.${item.frequency}`)})`} />
            ))}
          </>
        )}
      </div>
      <ExportFooter dataKey="profitability" />
    </div>
  )
}
