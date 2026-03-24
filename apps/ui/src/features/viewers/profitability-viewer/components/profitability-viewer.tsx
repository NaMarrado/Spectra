import { useT } from '@spectra/i18n'
import { useProfitabilityData } from '../hooks/use-profitability-data'
import { ROIChart } from './roi-chart'

export function ProfitabilityViewer() {
  const { t } = useT()
  const profData = useProfitabilityData()

  if (!profData) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col p-4">
      <ROIChart data={profData.cashflow} currency={profData.profit.currency} />
    </div>
  )
}
