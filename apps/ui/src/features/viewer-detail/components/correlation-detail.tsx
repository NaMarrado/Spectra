import { useT } from '@spectra/i18n'
import { useCorrelationData } from '../../viewers/correlation-viewer/hooks/use-correlation-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function CorrelationDetail() {
  const { t } = useT()
  const data = useCorrelationData()

  if (!data) return null

  const numPoints = data.taulist.length
  const tauMin = data.taulist[0]
  const tauMax = data.taulist[numPoints - 1]

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.increment_tau')} />
        <SectionLabel text={t('viewer_detail.info')} />
        {data.type && <DetailRow label={t('viewer_detail.type')} value={data.type} />}
        <DetailRow label={t('viewer_detail.points')} value={String(numPoints)} />
        <DetailRow label={t('viewer_detail.tau_range')} value={`${tauMin.toFixed(6)} to ${tauMax.toFixed(6)}`} />
      </div>
      <ExportFooter dataKey="correlation" />
    </div>
  )
}
