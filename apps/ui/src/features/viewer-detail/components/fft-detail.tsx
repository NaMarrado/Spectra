import { useT } from '@spectra/i18n'
import { useFFTData } from '../../viewers/fft-viewer/hooks/use-fft-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function FFTDetail() {
  const { t } = useT()
  const data = useFFTData()

  if (!data) return null

  const { frequencies, magnitudes } = data

  // Calculate stats
  const points = frequencies.length
  const freqMin = frequencies[0]
  const freqMax = frequencies[frequencies.length - 1]
  const peakMagnitude = Math.max(...magnitudes)

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.increment_hz')} />
        <SectionLabel text={t('viewer_detail.data')} />
        <DetailRow label={t('viewer_detail.points')} value={String(points)} />

        <SectionLabel text={t('viewer_detail.range')} />
        <DetailRow label={t('viewer_detail.min')} value={freqMin.toFixed(3)} />
        <DetailRow label={t('viewer_detail.max')} value={freqMax.toFixed(3)} />

        <SectionLabel text={t('viewer_detail.peak')} />
        <DetailRow label={t('viewer_detail.peak')} value={peakMagnitude.toFixed(6)} highlight />
      </div>

      <ExportFooter dataKey="fft_data" />
    </div>
  )
}
