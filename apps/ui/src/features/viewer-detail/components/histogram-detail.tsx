import { useT } from '@spectra/i18n'
import { useHistogramData } from '../../viewers/histogram-viewer/hooks/use-histogram-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function HistogramDetail() {
  const { t } = useT()
  const data = useHistogramData()

  if (!data) return null

  const { bins, edges, counts } = data

  // Calculate stats
  const rangeMin = edges[0]
  const rangeMax = edges[edges.length - 1]
  const totalCount = counts.reduce((sum, c) => sum + c, 0)
  const peakBin = Math.max(...counts)

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls hidePrecision />
        <SectionLabel text={t('viewer_detail.data')} />
        <DetailRow label={t('viewer_detail.bins')} value={String(bins)} />
        <DetailRow label={t('viewer_detail.total_count')} value={String(totalCount)} />

        <SectionLabel text={t('viewer_detail.range')} />
        <DetailRow label={t('viewer_detail.min')} value={rangeMin.toFixed(3)} />
        <DetailRow label={t('viewer_detail.max')} value={rangeMax.toFixed(3)} />

        <SectionLabel text={t('viewer_detail.peak')} />
        <DetailRow label={t('viewer_detail.peak_bin')} value={String(peakBin)} highlight />
      </div>

      <ExportFooter dataKey="histogram" />
    </div>
  )
}
