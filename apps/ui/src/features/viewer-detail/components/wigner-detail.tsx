import { useT } from '@spectra/i18n'
import { useWignerData } from '../../viewers/wigner-viewer/hooks/use-wigner-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function WignerDetail() {
  const { t } = useT()
  const data = useWignerData()

  if (!data) return null

  const gridSizeX = data.xvec.length
  const gridSizeY = data.yvec.length
  const xMin = data.xvec[0]
  const xMax = data.xvec[gridSizeX - 1]

  // Calculate W min/max if available
  let wMin: number | null = null
  let wMax: number | null = null
  if (data.W && data.W.length > 0) {
    const flattened = data.W.flat()
    wMin = Math.min(...flattened)
    wMax = Math.max(...flattened)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls hidePrecision />
        <SectionLabel text={t('viewer_detail.info')} />
        <DetailRow label={t('viewer_detail.grid_size')} value={`${gridSizeX} × ${gridSizeY}`} />
        {wMin !== null && <DetailRow label={t('viewer_detail.w_min')} value={wMin.toFixed(6)} />}
        {wMax !== null && <DetailRow label={t('viewer_detail.w_max')} value={wMax.toFixed(6)} />}
        <DetailRow label={t('viewer_detail.x_range')} value={`${xMin.toFixed(3)} to ${xMax.toFixed(3)}`} />
      </div>
      <ExportFooter dataKey="wigner" />
    </div>
  )
}
