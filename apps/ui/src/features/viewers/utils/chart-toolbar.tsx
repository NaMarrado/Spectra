import { useRef, useState, type ReactNode } from 'react'
import { useT } from '@spectra/i18n'
import Plotly from '../../../lib/plotly'

interface ChartWrapperProps {
  children: ReactNode
}

export function ChartWrapper({ children }: ChartWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { t } = useT()
  const [dragMode, setDragMode] = useState<'zoom' | 'pan'>('pan')
  const [spikes, setSpikes] = useState(false)

  const getPlotEl = () => {
    if (!containerRef.current) return null
    return containerRef.current.querySelector('.js-plotly-plot') as HTMLElement | null
  }

  const relayout = (update: Record<string, unknown>) => {
    const el = getPlotEl()
    if (el) Plotly.relayout(el, update)
  }

  const scaleAxes = (factor: number) => {
    const el = getPlotEl()
    if (!el) return
    const fl = (el as unknown as Record<string, unknown>)._fullLayout as Record<string, Record<string, unknown>> | undefined
    if (!fl?.xaxis?.range || !fl?.yaxis?.range) return
    const xr = fl.xaxis.range as number[]
    const yr = fl.yaxis.range as number[]
    const xc = (xr[0] + xr[1]) / 2
    const yc = (yr[0] + yr[1]) / 2
    const xh = (xr[1] - xr[0]) / 2 * factor
    const yh = (yr[1] - yr[0]) / 2 * factor
    Plotly.relayout(el, {
      'xaxis.range': [xc - xh, xc + xh],
      'yaxis.range': [yc - yh, yc + yh],
    })
  }

  return (
    <div ref={containerRef} className="w-full h-full relative" style={{ background: 'var(--bg-base)' }}>
      <div
        className="absolute top-2 left-2 z-10 flex items-center gap-0.5 rounded-md px-1 py-0.5"
        style={{ background: 'var(--bg-deep)', backdropFilter: 'blur(6px)', border: '1px solid var(--border-subtle)' }}
      >
        <ToolBtn tooltip={t('viewer_detail.toolbar_zoom_in')} onClick={() => scaleAxes(0.8)} icon={<IconZoomIn />} />
        <ToolBtn tooltip={t('viewer_detail.toolbar_zoom_out')} onClick={() => scaleAxes(1.25)} icon={<IconZoomOut />} />
        <ToolBtn tooltip={t('viewer_detail.toolbar_box_zoom')} onClick={() => { setDragMode('zoom'); relayout({ dragmode: 'zoom' }) }} active={dragMode === 'zoom'} icon={<IconBoxZoom />} />
        <ToolBtn tooltip={t('viewer_detail.toolbar_pan')} onClick={() => { setDragMode('pan'); relayout({ dragmode: 'pan' }) }} active={dragMode === 'pan'} icon={<IconPan />} />
        <Sep />
        <ToolBtn tooltip={t('viewer_detail.toolbar_autoscale')} onClick={() => relayout({ 'xaxis.autorange': true, 'yaxis.autorange': true })} icon={<IconAutoScale />} />
        <ToolBtn tooltip={t('viewer_detail.toolbar_reset')} onClick={() => relayout({ 'xaxis.autorange': true, 'yaxis.autorange': true, 'xaxis.range': undefined, 'yaxis.range': undefined })} icon={<IconReset />} />
        <ToolBtn tooltip={t('viewer_detail.toolbar_spikes')} onClick={() => { const next = !spikes; setSpikes(next); relayout({ 'xaxis.showspikes': next, 'yaxis.showspikes': next }) }} active={spikes} icon={<IconSpikes />} />
      </div>
      {children}
    </div>
  )
}

function ToolBtn({ tooltip, onClick, active, icon }: { tooltip: string; onClick: () => void; active?: boolean; icon: ReactNode }) {
  const [show, setShow] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const timeout = useRef<ReturnType<typeof setTimeout>>(null)

  const onEnter = (e: React.MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY })
    timeout.current = setTimeout(() => setShow(true), 400)
  }
  const onMove = (e: React.MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY })
  }
  const onLeave = () => {
    if (timeout.current) clearTimeout(timeout.current)
    setShow(false)
  }

  return (
    <div className="relative" onMouseEnter={onEnter} onMouseMove={onMove} onMouseLeave={onLeave}>
      <button
        className="w-7 h-7 flex items-center justify-center rounded"
        style={{
          color: active ? 'var(--text-primary)' : 'var(--text-muted)',
          background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
        }}
        onClick={onClick}
      >
        {icon}
      </button>
      {show && (
        <div
          className="fixed z-[100] px-2.5 py-1.5 rounded-md text-[11px] whitespace-nowrap pointer-events-none"
          style={{
            left: pos.x + 10, top: pos.y + 16,
            background: 'var(--bg-raised)', border: '1px solid var(--border-strong)',
            color: 'var(--text-secondary)', boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          {tooltip}
        </div>
      )}
    </div>
  )
}

function Sep() {
  return <div className="w-px h-4 mx-0.5" style={{ background: 'var(--border-subtle)' }} />
}

const S = { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

function IconZoomIn() {
  return <svg {...S}><circle cx="7" cy="7" r="4.5" /><line x1="10.5" y1="10.5" x2="14" y2="14" /><line x1="5" y1="7" x2="9" y2="7" /><line x1="7" y1="5" x2="7" y2="9" /></svg>
}
function IconZoomOut() {
  return <svg {...S}><circle cx="7" cy="7" r="4.5" /><line x1="10.5" y1="10.5" x2="14" y2="14" /><line x1="5" y1="7" x2="9" y2="7" /></svg>
}
function IconBoxZoom() {
  return <svg {...S}><rect x="2" y="2" width="12" height="12" rx="1" strokeDasharray="2 2" /><line x1="5" y1="5" x2="11" y2="11" /><polyline points="8,5 5,5 5,8" /></svg>
}
function IconPan() {
  return <svg {...S}><line x1="8" y1="2" x2="8" y2="14" /><line x1="2" y1="8" x2="14" y2="8" /><polyline points="6,4 8,2 10,4" /><polyline points="6,12 8,14 10,12" /><polyline points="4,6 2,8 4,10" /><polyline points="12,6 14,8 12,10" /></svg>
}
function IconAutoScale() {
  return <svg {...S}><polyline points="2,6 2,2 6,2" /><polyline points="10,2 14,2 14,6" /><polyline points="14,10 14,14 10,14" /><polyline points="6,14 2,14 2,10" /><rect x="5" y="5" width="6" height="6" rx="1" /></svg>
}
function IconReset() {
  return <svg {...S}><path d="M3,8 A5,5 0 1,1 4.5,12" /><polyline points="1,6 3,8 5,6" /></svg>
}
function IconSpikes() {
  return <svg {...S}><line x1="8" y1="1" x2="8" y2="15" strokeDasharray="2 2" /><line x1="1" y1="8" x2="15" y2="8" strokeDasharray="2 2" /><circle cx="8" cy="8" r="2" /></svg>
}
