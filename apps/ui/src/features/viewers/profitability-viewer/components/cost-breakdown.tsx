import { useT } from '@spectra/i18n'
import type { ProfitabilityData } from '../hooks/use-profitability-data'

interface CostBreakdownProps {
  data: ProfitabilityData
}

export function CostBreakdown({ data }: CostBreakdownProps) {
  const { t } = useT()
  const items = data.cost_breakdown ?? []

  const freq = (f: string) => t(`viewer_detail.frequency.${f}`) !== `viewer_detail.frequency.${f}` ? t(`viewer_detail.frequency.${f}`) : f

  return (
    <div className="rounded-lg p-4" style={{ background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)' }}>
      <div className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>
        {t('viewer_detail.cost_breakdown')}
      </div>
      {items.length > 0 ? (
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-center justify-between text-[12px] font-mono">
              <span style={{ color: 'var(--text-secondary)' }}>{item.name || `${t('viewer_detail.item')} ${i + 1}`}</span>
              <span style={{ color: 'var(--text-primary)' }}>
                {item.amount.toLocaleString()} {data.currency}
                <span className="text-[10px] ml-1" style={{ color: 'var(--text-muted)' }}>
                  ({freq(item.frequency)})
                </span>
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <BreakdownRow label={t('viewer_detail.upfront')} value={`${data.total_upfront.toLocaleString()} ${data.currency}`} />
          <BreakdownRow label={t('viewer_detail.yearly_revenue')} value={`${data.yearly_revenue.toLocaleString()} ${data.currency}`} highlight />
          <BreakdownRow label={t('viewer_detail.yearly_costs')} value={`${data.yearly_costs.toLocaleString()} ${data.currency}`} />
          <BreakdownRow label={t('viewer_detail.yearly_net')} value={`${data.yearly_net_profit.toLocaleString()} ${data.currency}`} highlight={data.yearly_net_profit > 0} />
        </div>
      )}
    </div>
  )
}

function BreakdownRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between text-[12px] font-mono">
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ color: highlight ? 'var(--node-source)' : 'var(--text-primary)' }}>{value}</span>
    </div>
  )
}
