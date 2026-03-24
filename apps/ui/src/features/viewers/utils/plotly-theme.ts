export function getPlotlyLayout(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  const style = getComputedStyle(document.documentElement)
  const bg = style.getPropertyValue('--bg-base').trim() || '#141418'
  const textColor = style.getPropertyValue('--text-secondary').trim() || '#a0a0a8'
  const gridColor = style.getPropertyValue('--border-subtle').trim() || '#2a2a30'
  const fontFamily = 'Inter, system-ui, sans-serif'

  return {
    paper_bgcolor: bg,
    plot_bgcolor: bg,
    font: { family: fontFamily, size: 11, color: textColor },
    margin: { t: 30, r: 30, b: 50, l: 60 },
    xaxis: { gridcolor: gridColor, zerolinecolor: gridColor, color: textColor, ...((overrides.xaxis as object) || {}) },
    yaxis: { gridcolor: gridColor, zerolinecolor: gridColor, color: textColor, ...((overrides.yaxis as object) || {}) },
    legend: { font: { size: 10, color: textColor }, bgcolor: 'rgba(0,0,0,0)' },
    autosize: true,
    ...overrides,
  }
}

export const PLOTLY_CONFIG = {
  displayModeBar: true,
  modeBarButtonsToRemove: ['lasso2d', 'select2d'] as string[],
  displaylogo: false,
  responsive: true,
}

export const TRACE_COLORS = [
  '#4a90d9', '#d94a4a', '#4ad97a', '#d9d94a',
  '#d94ad9', '#4ad9d9', '#d9904a', '#904ad9',
]
