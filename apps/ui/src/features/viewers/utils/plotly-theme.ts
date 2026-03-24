import { useMemo, useRef } from 'react'
import { useViewerStore } from '../../../stores/viewer-store'

let _themeCache: { bg: string; text: string; grid: string } | null = null

function readThemeColors() {
  if (_themeCache) return _themeCache
  const style = getComputedStyle(document.documentElement)
  _themeCache = {
    bg: style.getPropertyValue('--bg-base').trim() || '#141418',
    text: style.getPropertyValue('--text-secondary').trim() || '#a0a0a8',
    grid: style.getPropertyValue('--border-subtle').trim() || '#2a2a30',
  }
  return _themeCache
}

export function invalidateThemeCache() { _themeCache = null }

export function getPlotlyLayout(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  const { bg, text, grid } = readThemeColors()
  const { xaxis, yaxis, ...rest } = overrides
  return {
    paper_bgcolor: bg,
    plot_bgcolor: bg,
    font: { family: 'Inter, system-ui, sans-serif', size: 11, color: text },
    margin: { t: 30, r: 30, b: 50, l: 60 },
    xaxis: { gridcolor: grid, zerolinecolor: grid, color: text, ...((xaxis as object) || {}) },
    yaxis: { gridcolor: grid, zerolinecolor: grid, color: text, ...((yaxis as object) || {}) },
    legend: { font: { size: 12, color: text }, bgcolor: 'rgba(0,0,0,0)', itemdoubleclick: false },
    hovermode: 'x unified',
    hoverlabel: { bgcolor: bg, bordercolor: grid, font: { family: 'JetBrains Mono, monospace', size: 11, color: text } },
    dragmode: 'pan',
    autosize: true,
    ...rest,
  }
}

export function useStableLayout(overrides: Record<string, unknown> = {}) {
  const keyRef = useRef(JSON.stringify(overrides))
  const key = JSON.stringify(overrides)
  if (key !== keyRef.current) keyRef.current = key

  return useMemo(() => getPlotlyLayout(overrides), [keyRef.current])
}

export const PLOTLY_CONFIG: Record<string, unknown> = {
  displayModeBar: false,
  displaylogo: false,
  responsive: true,
  scrollZoom: true,
  doubleClick: false,
  showTips: false,
}

export function useViewerLayout(overrides: Record<string, unknown> = {}) {
  const chartRange = useViewerStore((s) => s.chartRange)

  const xaxis: Record<string, unknown> = { ...((overrides.xaxis as object) || {}) }
  const yaxis: Record<string, unknown> = { ...((overrides.yaxis as object) || {}) }

  if (chartRange.xMin !== null || chartRange.xMax !== null) {
    const base = (xaxis.range as number[]) || []
    xaxis.range = [chartRange.xMin ?? base[0], chartRange.xMax ?? base[1]]
    xaxis.autorange = false
  }

  if (chartRange.yMin !== null || chartRange.yMax !== null) {
    const base = (yaxis.range as number[]) || []
    yaxis.range = [chartRange.yMin ?? base[0], chartRange.yMax ?? base[1]]
    yaxis.autorange = false
  }

  return useStableLayout({ ...overrides, xaxis, yaxis })
}

export const TRACE_COLORS = [
  '#4a90d9', '#d94a4a', '#4ad97a', '#d9d94a',
  '#d94ad9', '#4ad9d9', '#d9904a', '#904ad9',
]
