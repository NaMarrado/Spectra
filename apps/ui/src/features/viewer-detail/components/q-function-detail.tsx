import { useT } from '@spectra/i18n'
import { useQFunctionData } from '../../viewers/q-function-viewer/hooks/use-q-function-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function QFunctionDetail() {
  const { t } = useT()
  const data = useQFunctionData()

  if (!data) return null

  const gridSizeX = data.xvec.length
  const gridSizeY = data.yvec.length
  const xMin = data.xvec[0]
  const xMax = data.xvec[gridSizeX - 1]

  // Calculate Q min/max if available
  let qMin: number | null = null
  let qMax: number | null = null
  if (data.Q && data.Q.length > 0) {
    const flattened = data.Q.flat()
    qMin = Math.min(...flattened)
    qMax = Math.max(...flattened)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.increment_x')} />
        <SectionLabel text={t('viewer_detail.info')} />
        <DetailRow label={t('viewer_detail.grid_size')} value={`${gridSizeX} × ${gridSizeY}`} />
        {qMin !== null && <DetailRow label={t('viewer_detail.q_min')} value={qMin.toFixed(6)} />}
        {qMax !== null && <DetailRow label={t('viewer_detail.q_max')} value={qMax.toFixed(6)} />}
        <DetailRow label={t('viewer_detail.x_range')} value={`${xMin.toFixed(3)} to ${xMax.toFixed(3)}`} />
      </div>
      <ExportFooter dataKey="q_function" />
    </div>
  )
}
