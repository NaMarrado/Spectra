import { useCallback } from 'react'
import { useT } from '@spectra/i18n'
import { useSpectrumData } from '../../viewers/spectrum-viewer/hooks/use-spectrum-data'
import { useViewerStore } from '../../../stores/viewer-store'
import { exportSpectrumCSV, downloadCSV } from '@spectra/run-recorder'
import { useSimulationStore } from '../../../stores/simulation-store'

export function SpectrumDetail() {
  const { t } = useT()
  const spectrumData = useSpectrumData()
  const results = useSimulationStore((s) => s.results)
  const chartRange = useViewerStore((s) => s.chartRange)
  const setChartRange = useViewerStore((s) => s.setChartRange)
  const resetChartRange = useViewerStore((s) => s.resetChartRange)

  const handleCSV = useCallback(() => {
    if (!spectrumData) return
    const csv = exportSpectrumCSV(spectrumData.data)
    downloadCSV(csv, `spectra-spectrum-${Date.now()}.csv`)
  }, [spectrumData])

  const handleJSON = useCallback(() => {
    if (!results) return
    const json = JSON.stringify(results, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `spectra-results-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [results])

  const handleClipboard = useCallback(() => {
    if (!results) return
    navigator.clipboard.writeText(JSON.stringify(results, null, 2))
  }, [results])

  if (!spectrumData) return null

  const { stats } = spectrumData

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <SectionLabel text={t('viewer_detail.axis_range')} />
        <div className="grid grid-cols-2 gap-1.5">
          <RangeInput label={`${t('results.chart.x_label')} min`} value={chartRange.xMin} placeholder={String(stats.rangeMin)} onChange={(v) => setChartRange({ xMin: v })} />
          <RangeInput label={`${t('results.chart.x_label')} max`} value={chartRange.xMax} placeholder={String(stats.rangeMax)} onChange={(v) => setChartRange({ xMax: v })} />
          <RangeInput label={t('viewer_detail.y_min')} value={chartRange.yMin} placeholder="0" onChange={(v) => setChartRange({ yMin: v })} />
          <RangeInput label={t('viewer_detail.y_max')} value={chartRange.yMax} placeholder="100" onChange={(v) => setChartRange({ yMax: v })} />
        </div>
        <RangeInput label={t('viewer_detail.step_unit_nm')} value={chartRange.step} placeholder="auto" onChange={(v) => setChartRange({ step: v })} />
        <button className="w-full h-6 rounded text-[10px] font-medium" style={{ background: 'var(--bg-hover)', color: 'var(--text-muted)' }} onClick={resetChartRange}>
          {t('viewer_detail.reset')}
        </button>

        <SectionLabel text={t('viewer_detail.peak_analysis')} />
        <DetailRow label={t('results.summary.peak_absorption')} value={`${stats.peakAbsorption}%`} />
        <DetailRow label={t('results.summary.peak_wavelength')} value={`${stats.peakWavelength} nm`} />
        <DetailRow label={t('results.summary.avg_absorption')} value={`${stats.avgAbsorption}%`} />

        <SectionLabel text={t('viewer_detail.range')} />
        <DetailRow label={t('viewer_detail.min')} value={`${stats.rangeMin} nm`} />
        <DetailRow label={t('viewer_detail.max')} value={`${stats.rangeMax} nm`} />
        <DetailRow label={t('viewer_detail.points')} value={String(stats.points)} />
      </div>

      <div className="flex-shrink-0 p-3 space-y-1.5" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <ExportBtn label={t('results.export.csv')} onClick={handleCSV} />
        <ExportBtn label={t('results.export.json')} onClick={handleJSON} />
        <ExportBtn label={t('results.export.clipboard')} onClick={handleClipboard} />
      </div>
    </div>
  )
}

function SectionLabel({ text }: { text: string }) {
  return <div className="text-[10px] font-semibold uppercase tracking-widest pt-2" style={{ color: 'var(--text-muted)' }}>{text}</div>
}
function DetailRow({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-[11px] font-mono"><span style={{ color: 'var(--text-muted)' }}>{label}</span><span style={{ color: 'var(--text-primary)' }}>{value}</span></div>
}
function ExportBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return <button className="w-full text-left h-7 px-2 rounded text-[11px]" style={{ background: 'var(--bg-base)', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }} onClick={onClick}>{label}</button>
}
function RangeInput({ label, value, placeholder, onChange }: { label: string; value: number | null; placeholder: string; onChange: (v: number | null) => void }) {
  return (
    <div>
      <div className="text-[9px] mb-0.5" style={{ color: 'var(--text-muted)' }}>{label}</div>
      <input type="number" className="w-full h-6 px-1.5 rounded text-[11px] font-mono" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)', outline: 'none' }} value={value ?? ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />
    </div>
  )
}
