import { useT } from '@spectra/i18n'
import { useFloquetData } from '../../viewers/floquet-viewer/hooks/use-floquet-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function FloquetDetail() {
  const { t } = useT()
  const floquetData = useFloquetData()

  if (!floquetData) return null

  const numModes = floquetData.energies.length
  const energies = floquetData.energies
  const minEnergy = Math.min(...energies)
  const maxEnergy = Math.max(...energies)

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.increment_e')} />
        <SectionLabel text={t('viewer_detail.floquet_analysis')} />
        <DetailRow label={t('viewer_detail.num_modes')} value={String(numModes)} />
        <DetailRow label={t('viewer_detail.period')} value={`${floquetData.T}`} />

        <SectionLabel text={t('viewer_detail.energy_range')} />
        <DetailRow label={t('viewer_detail.min')} value={`${minEnergy}`} />
        <DetailRow label={t('viewer_detail.max')} value={`${maxEnergy}`} />
      </div>

      <ExportFooter dataKey="floquet" />
    </div>
  )
}
