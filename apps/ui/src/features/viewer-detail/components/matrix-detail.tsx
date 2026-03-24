import { useT } from '@spectra/i18n'
import { useMatrixData } from '../../viewers/matrix-viewer/hooks/use-matrix-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function MatrixDetail() {
  const { t } = useT()
  const data = useMatrixData()

  if (!data) return null

  const { shape } = data

  // Calculate derived values
  const shapeStr = shape.join(' × ')
  const dimensions = `${shape.length}D`

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.increment_idx')} />
        <SectionLabel text={t('viewer_detail.data')} />
        <DetailRow label={t('viewer_detail.shape')} value={shapeStr} />
        <DetailRow label={t('viewer_detail.dimensions')} value={dimensions} />
      </div>

      <ExportFooter dataKey="matrix_result" />
    </div>
  )
}
