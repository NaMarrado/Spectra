import { useT } from '@spectra/i18n'
import { useDynamicsData } from '../../viewers/dynamics-viewer/hooks/use-dynamics-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function DynamicsDetail() {
  const { t } = useT()
  const data = useDynamicsData()

  if (!data) return null

  const numTimes = data.populations.length

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.increment_t')} />
        <SectionLabel text={t('viewer_detail.info')} />
        <DetailRow label={t('viewer_detail.solver_type')} value={data.type || 'Unknown'} />
        <DetailRow label={t('viewer_detail.num_states')} value={String(data.num_states)} />
        <DetailRow label={t('viewer_detail.t_max')} value={String(data.t_max)} />
        <DetailRow label={t('viewer_detail.time_points')} value={String(numTimes)} />
      </div>
      <ExportFooter dataKey="dynamics" />
    </div>
  )
}
