import { useT } from '@spectra/i18n'
import { useElectricalData } from '../../viewers/electrical-viewer/hooks/use-electrical-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function ElectricalDetail() {
  const { t } = useT()
  const data = useElectricalData()

  if (!data) return null

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.step_unit_v')} />

        <SectionLabel text={t('viewer_detail.iv_parameters')} />
        <DetailRow label={t('results.summary.efficiency')} value={`${data.efficiency_pct}%`} highlight />
        <DetailRow label={t('results.summary.power')} value={`${data.power_W_m2} W/m\u00B2`} highlight />
        <DetailRow label={t('results.summary.jsc')} value={`${data.Jsc_mA_cm2} mA/cm\u00B2`} />
        <DetailRow label={t('results.summary.voc')} value={`${data.Voc_V} V`} />
        <DetailRow label={t('results.summary.ff')} value={`${(data.FF * 100).toFixed(1)}%`} />
        <DetailRow label={t('results.summary.panel_2m2')} value={`${data.power_2m2_panel_W} W`} />
      </div>
      <ExportFooter dataKey="electrical" />
    </div>
  )
}
