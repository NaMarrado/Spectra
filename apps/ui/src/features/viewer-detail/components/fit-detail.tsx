import { useT } from '@spectra/i18n'
import { useFitData } from '../../viewers/fit-viewer/hooks/use-fit-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function FitDetail() {
  const { t } = useT()
  const fitData = useFitData()

  if (!fitData) return null

  const degree = fitData.coefficients.length - 1
  const dataPoints = fitData.x.length
  const r2Formatted = fitData.r_squared.toFixed(6)

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.increment_x')} />
        <SectionLabel text={t('viewer_detail.fit_summary')} />
        <DetailRow label={t('viewer_detail.r_squared')} value={r2Formatted} highlight={fitData.r_squared > 0.95} />
        <DetailRow label={t('viewer_detail.degree')} value={String(degree)} />
        <DetailRow label={t('viewer_detail.data_points')} value={String(dataPoints)} />

        <SectionLabel text={t('viewer_detail.coefficients')} />
        {fitData.coefficients.map((coeff, idx) => (
          <DetailRow
            key={idx}
            label={`${t('viewer_detail.coefficient')} ${idx}`}
            value={coeff.toExponential(6)}
          />
        ))}
      </div>

      <ExportFooter dataKey="fit" />
    </div>
  )
}
