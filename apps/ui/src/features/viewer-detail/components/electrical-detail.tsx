import { useT } from '@spectra/i18n'
import { useElectricalData } from '../../viewers/electrical-viewer/hooks/use-electrical-data'
import { useViewerStore } from '../../../stores/viewer-store'

export function ElectricalDetail() {
  const { t } = useT()
  const data = useElectricalData()
  const chartRange = useViewerStore((s) => s.chartRange)
  const setChartRange = useViewerStore((s) => s.setChartRange)
  const resetChartRange = useViewerStore((s) => s.resetChartRange)

  if (!data) return null

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <SectionLabel text={t('viewer_detail.axis_range')} />
        <div className="grid grid-cols-2 gap-1.5">
          <RangeInput label={t('viewer_detail.v_min')} value={chartRange.xMin} placeholder="0" onChange={(v) => setChartRange({ xMin: v })} />
          <RangeInput label={t('viewer_detail.v_max')} value={chartRange.xMax} placeholder={String(data.Voc_V)} onChange={(v) => setChartRange({ xMax: v })} />
        </div>
        <RangeInput label={t('viewer_detail.step_unit_v')} value={chartRange.step} placeholder="auto" onChange={(v) => setChartRange({ step: v })} />
        <button className="w-full h-6 rounded text-[10px] font-medium" style={{ background: 'var(--bg-hover)', color: 'var(--text-muted)' }} onClick={resetChartRange}>
          {t('viewer_detail.reset')}
        </button>

        <SectionLabel text={t('viewer_detail.iv_parameters')} />
        <DetailRow label={t('results.summary.efficiency')} value={`${data.efficiency_pct}%`} highlight />
        <DetailRow label={t('results.summary.power')} value={`${data.power_W_m2} W/m\u00B2`} highlight />
        <DetailRow label={t('results.summary.jsc')} value={`${data.Jsc_mA_cm2} mA/cm\u00B2`} />
        <DetailRow label={t('results.summary.voc')} value={`${data.Voc_V} V`} />
        <DetailRow label={t('results.summary.ff')} value={`${(data.FF * 100).toFixed(1)}%`} />
        <DetailRow label={t('results.summary.panel_2m2')} value={`${data.power_2m2_panel_W} W`} />
      </div>
    </div>
  )
}

function SectionLabel({ text }: { text: string }) {
  return <div className="text-[10px] font-semibold uppercase tracking-widest pt-2" style={{ color: 'var(--text-muted)' }}>{text}</div>
}
function DetailRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return <div className="flex justify-between text-[11px] font-mono"><span style={{ color: 'var(--text-muted)' }}>{label}</span><span style={{ color: highlight ? 'var(--node-source)' : 'var(--text-primary)' }}>{value}</span></div>
}
function RangeInput({ label, value, placeholder, onChange }: { label: string; value: number | null; placeholder: string; onChange: (v: number | null) => void }) {
  return (
    <div>
      <div className="text-[9px] mb-0.5" style={{ color: 'var(--text-muted)' }}>{label}</div>
      <input type="number" className="w-full h-6 px-1.5 rounded text-[11px] font-mono" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)', outline: 'none' }} value={value ?? ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />
    </div>
  )
}
