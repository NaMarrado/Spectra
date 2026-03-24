import React, { useCallback, useState, useRef, useEffect } from 'react'
import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'
import { useViewerStore } from '../../../stores/viewer-store'
import Plotly from '../../../lib/plotly'

export const SectionLabel = React.memo(function SectionLabel({ text }: { text: string }) {
  return <div className="text-[11px] font-semibold uppercase tracking-widest pt-2" style={{ color: 'var(--text-muted)' }}>{text}</div>
})

export const DetailRow = React.memo(function DetailRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between text-[11px] font-mono">
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ color: highlight ? 'var(--node-source)' : 'var(--text-primary)' }}>{value}</span>
    </div>
  )
})

export function ExportBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      className="w-full text-left h-7 px-2 rounded text-[11px]"
      style={{ background: 'var(--bg-base)', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export function useExportHandlers(dataKey?: string) {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)

  const data = dataKey && results ? (results as Record<string, unknown>)[dataKey] : results

  const handleJSON = useCallback(() => {
    if (!data) return
    const json = JSON.stringify(data, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `spectra-${dataKey || 'results'}-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [data, dataKey])

  const handleClipboard = useCallback(() => {
    if (!data) return
    navigator.clipboard.writeText(JSON.stringify(data, null, 2))
  }, [data])

  const handleCSV = useCallback(() => {
    if (!data) return
    let csv = ''
    if (Array.isArray(data)) {
      const keys = Object.keys(data[0] || {})
      csv = keys.join(',') + '\n' + data.map((row: Record<string, unknown>) => keys.map((k) => row[k]).join(',')).join('\n')
    } else if (typeof data === 'object') {
      csv = Object.entries(data as Record<string, unknown>).map(([k, v]) => `${k},${JSON.stringify(v)}`).join('\n')
    }
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `spectra-${dataKey || 'results'}-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }, [data, dataKey])

  const handlePNG = useCallback(() => {
    const el = document.querySelector('.js-plotly-plot') as HTMLElement | null
    if (el) Plotly.downloadImage(el, { format: 'png', width: 1920, height: 1080, filename: `spectra-chart-${Date.now()}` })
  }, [])

  const handleSVG = useCallback(() => {
    const el = document.querySelector('.js-plotly-plot') as HTMLElement | null
    if (el) Plotly.downloadImage(el, { format: 'svg', filename: `spectra-chart-${Date.now()}` })
  }, [])

  return { handleJSON, handleClipboard, handleCSV, handlePNG, handleSVG, t }
}

export function RangeInput({ label, value, placeholder, onChange, step }: { label: string; value: number | null; placeholder: string; onChange: (v: number | null) => void; step?: number | null }) {
  return (
    <div>
      <div className="text-[10px] mb-0.5" style={{ color: 'var(--text-muted)' }}>{label}</div>
      <input type="number" className="w-full h-6 px-1.5 rounded text-[11px] font-mono" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)', outline: 'none' }} value={value ?? ''} placeholder={placeholder} step={step && step > 0 ? step : 'any'} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />
    </div>
  )
}

export function AxisRangeControls({ precisionLabel, hidePrecision }: { precisionLabel?: string; hidePrecision?: boolean } = {}) {
  const { t } = useT()
  const chartRange = useViewerStore((s) => s.chartRange)
  const setChartRange = useViewerStore((s) => s.setChartRange)
  const resetChartRange = useViewerStore((s) => s.resetChartRange)

  return (
    <div className="pt-1">
      <SectionLabel text={t('viewer_detail.axis_range')} />
      <div className="grid grid-cols-2 gap-1.5">
        <RangeInput label={t('viewer_detail.x_min')} value={chartRange.xMin} placeholder="auto" onChange={(v) => setChartRange({ xMin: v })} />
        <RangeInput label={t('viewer_detail.x_max')} value={chartRange.xMax} placeholder="auto" onChange={(v) => setChartRange({ xMax: v })} />
        <RangeInput label={t('viewer_detail.y_min')} value={chartRange.yMin} placeholder="auto" onChange={(v) => setChartRange({ yMin: v })} />
        <RangeInput label={t('viewer_detail.y_max')} value={chartRange.yMax} placeholder="auto" onChange={(v) => setChartRange({ yMax: v })} />
        {!hidePrecision && (
          <div className="col-span-2">
            <RangeInput label={precisionLabel || t('viewer_detail.increment')} value={chartRange.step} placeholder="auto" onChange={(v) => setChartRange({ step: v !== null && v < 0 ? 0 : v })} />
          </div>
        )}
      </div>
      <button className="w-full h-6 mt-1.5 rounded text-[11px] font-medium" style={{ background: 'var(--bg-hover)', color: 'var(--text-muted)' }} onClick={resetChartRange}>
        {t('viewer_detail.reset')}
      </button>
    </div>
  )
}

export function ExportFooter({ dataKey }: { dataKey?: string }) {
  const { handleJSON, handleClipboard, handleCSV, handlePNG, handleSVG, t } = useExportHandlers(dataKey)
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  const doAndClose = (fn: () => void) => () => { fn(); setOpen(false) }

  return (
    <div ref={ref} className="flex-shrink-0 p-3 relative" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <button
        className="w-full h-7 px-2 rounded text-[11px] flex items-center justify-between"
        style={{ background: 'var(--bg-base)', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}
        onClick={() => setOpen(!open)}
      >
        <span>{t('viewer_detail.export')}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <polyline points={open ? '2,7 5,3 8,7' : '2,3 5,7 8,3'} />
        </svg>
      </button>
      {open && (
        <div
          className="absolute left-3 right-3 bottom-full mb-1 rounded-md py-1 space-y-0.5"
          style={{ background: 'var(--bg-raised)', border: '1px solid var(--border-strong)', boxShadow: '0 -4px 16px rgba(0,0,0,0.4)' }}
        >
          <DropdownItem label={t('viewer_detail.export_png')} onClick={doAndClose(handlePNG)} />
          <DropdownItem label={t('viewer_detail.export_svg')} onClick={doAndClose(handleSVG)} />
          <DropdownItem label={t('viewer_detail.export_csv')} onClick={doAndClose(handleCSV)} />
          <DropdownItem label={t('viewer_detail.export_json')} onClick={doAndClose(handleJSON)} />
          <DropdownItem label={t('viewer_detail.export_clipboard')} onClick={doAndClose(handleClipboard)} />
        </div>
      )}
    </div>
  )
}

function DropdownItem({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      className="w-full text-left h-7 px-3 text-[11px] hover:bg-white/5"
      style={{ color: 'var(--text-secondary)' }}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
