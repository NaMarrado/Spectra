import { useT } from '@spectra/i18n'
import { usePowerSpectrumData } from '../../viewers/power-spectrum-viewer/hooks/use-power-spectrum-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function PowerSpectrumDetail() {
  const { t } = useT()
  const data = usePowerSpectrumData()

  if (!data) return null

  const { wlist, spectrum } = data

  // Calculate stats
  const points = wlist.length
  const omegaMin = wlist[0]
  const omegaMax = wlist[wlist.length - 1]
  const peakValue = Math.max(...spectrum)

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.increment_omega')} />
        <SectionLabel text={t('viewer_detail.data')} />
        <DetailRow label={t('viewer_detail.points')} value={String(points)} />

        <SectionLabel text={t('viewer_detail.range')} />
        <DetailRow label={t('viewer_detail.min')} value={`${omegaMin.toFixed(3)}`} />
        <DetailRow label={t('viewer_detail.max')} value={`${omegaMax.toFixed(3)}`} />

        <SectionLabel text={t('viewer_detail.peak')} />
        <DetailRow label={t('viewer_detail.peak')} value={peakValue.toFixed(6)} highlight />
      </div>

      <ExportFooter dataKey="spectrum_result" />
    </div>
  )
}
