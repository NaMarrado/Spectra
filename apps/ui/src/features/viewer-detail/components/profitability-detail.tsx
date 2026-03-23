import { useT } from '@spectra/i18n'
import { useProfitabilityData } from '../../viewers/profitability-viewer/hooks/use-profitability-data'

export function ProfitabilityDetail() {
  const { t } = useT()
  const profData = useProfitabilityData()

  if (!profData) return null

  const { profit } = profData

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <SectionLabel text={t('viewer.detail.financial_summary')} />
        <DetailRow label={t('results.summary.lifetime_profit')} value={`${profit.lifetime_profit.toLocaleString()} ${profit.currency}`} highlight={profit.profitable} />
        <DetailRow label={t('results.summary.real_roi')} value={`${profit.roi_years} ${t('results.summary.years')}`} />

        <SectionLabel text={t('viewer.detail.cashflow')} />
        <DetailRow label={t('results.summary.upfront_cost')} value={`${profit.total_upfront.toLocaleString()} ${profit.currency}`} />
        <DetailRow label={t('results.summary.yearly_revenue')} value={`${profit.yearly_revenue.toLocaleString()} ${profit.currency}`} />
        <DetailRow label={t('viewer.detail.yearly_costs')} value={`${profit.yearly_costs.toLocaleString()} ${profit.currency}`} />
        <DetailRow label={t('results.summary.yearly_net')} value={`${profit.yearly_net_profit.toLocaleString()} ${profit.currency}`} />
        <DetailRow label={t('viewer.detail.lifespan')} value={`${profit.lifespan_years} ${t('results.summary.years')}`} />

        {profit.cost_breakdown && profit.cost_breakdown.length > 0 && (
          <>
            <SectionLabel text={t('viewer.detail.cost_items')} />
            {profit.cost_breakdown.map((item, i) => (
              <DetailRow key={i} label={item.name || `${t('viewer.detail.item')} ${i + 1}`} value={`${item.amount.toLocaleString()} ${profit.currency} (${t(`viewer.detail.frequency.${item.frequency}`)})`} />
            ))}
          </>
        )}
      </div>
    </div>
  )
}

function SectionLabel({ text }: { text: string }) {
  return <div className="text-[10px] font-semibold uppercase tracking-widest pt-2" style={{ color: 'var(--text-muted)' }}>{text}</div>
}
function DetailRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return <div className="flex justify-between text-[11px] font-mono"><span style={{ color: 'var(--text-muted)' }}>{label}</span><span style={{ color: highlight ? 'var(--node-source)' : 'var(--text-primary)' }}>{value}</span></div>
}
