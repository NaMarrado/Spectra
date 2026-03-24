import { useMemo, useRef } from 'react'

function readThemeColors() {
  const style = getComputedStyle(document.documentElement)
  return {
    bg: style.getPropertyValue('--bg-base').trim() || '#141418',
    text: style.getPropertyValue('--text-secondary').trim() || '#a0a0a8',
    grid: style.getPropertyValue('--border-subtle').trim() || '#2a2a30',
  }
}

export function getPlotlyLayout(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  const { bg, text, grid } = readThemeColors()
  return {
    paper_bgcolor: bg,
    plot_bgcolor: bg,
    font: { family: 'Inter, system-ui, sans-serif', size: 11, color: text },
    margin: { t: 30, r: 30, b: 50, l: 60 },
    xaxis: { gridcolor: grid, zerolinecolor: grid, color: text, ...((overrides.xaxis as object) || {}) },
    yaxis: { gridcolor: grid, zerolinecolor: grid, color: text, ...((overrides.yaxis as object) || {}) },
    legend: { font: { size: 10, color: text }, bgcolor: 'rgba(0,0,0,0)' },
    hovermode: 'x unified',
    hoverlabel: { bgcolor: bg, bordercolor: grid, font: { family: 'JetBrains Mono, monospace', size: 11, color: text } },
    autosize: true,
    ...overrides,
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
}

export const TRACE_COLORS = [
  '#4a90d9', '#d94a4a', '#4ad97a', '#d9d94a',
  '#d94ad9', '#4ad9d9', '#d9904a', '#904ad9',
]
