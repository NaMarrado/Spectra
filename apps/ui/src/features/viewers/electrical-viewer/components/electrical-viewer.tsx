import { useT } from '@spectra/i18n'
import { useElectricalData } from '../hooks/use-electrical-data'
import { IVCurveChart } from './iv-curve-chart'

export function ElectricalViewer() {
  const { t } = useT()
  const data = useElectricalData()

  if (!data) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col p-4">
      <IVCurveChart data={data} />
    </div>
  )
}
