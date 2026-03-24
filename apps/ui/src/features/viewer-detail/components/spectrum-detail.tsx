import { useT } from '@spectra/i18n'
import { useSpectrumData } from '../../viewers/spectrum-viewer/hooks/use-spectrum-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function SpectrumDetail() {
  const { t } = useT()
  const spectrumData = useSpectrumData()

  if (!spectrumData) return null

  const { stats } = spectrumData

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.step_unit_nm')} />

        <SectionLabel text={t('viewer_detail.peak_analysis')} />
        <DetailRow label={t('results.summary.peak_absorption')} value={`${stats.peakAbsorption}%`} />
        <DetailRow label={t('results.summary.peak_wavelength')} value={`${stats.peakWavelength} nm`} />
        <DetailRow label={t('results.summary.avg_absorption')} value={`${stats.avgAbsorption}%`} />

        <SectionLabel text={t('viewer_detail.range')} />
        <DetailRow label={t('viewer_detail.min')} value={`${stats.rangeMin} nm`} />
        <DetailRow label={t('viewer_detail.max')} value={`${stats.rangeMax} nm`} />
        <DetailRow label={t('viewer_detail.points')} value={String(stats.points)} />
      </div>
      <ExportFooter dataKey="spectrum" />
    </div>
  )
}
