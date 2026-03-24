import { useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useStableLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { useT } from '@spectra/i18n'
import type { CashflowPoint } from '../hooks/use-profitability-data'

interface ROIChartProps {
  data: CashflowPoint[]
  currency: string
}

export function ROIChart({ data, currency }: ROIChartProps) {
  const { t } = useT()

  const layout = useStableLayout({
    xaxis: { title: t('viewers.chart.year') },
    yaxis: { title: `${t('viewers.chart.cumulative')} (${currency})`, tickformat: ',.0f' },
    shapes: [{ type: 'line', x0: 0, x1: 1, xref: 'paper', y0: 0, y1: 0, yref: 'y', line: { color: 'var(--text-muted)', dash: 'dash' } }],
  })

  const traces = useMemo(() => [
    {
      x: data.map((d) => d.year),
      y: data.map((d) => d.cumulative),
      type: 'scatter',
      mode: 'lines',
      name: t('viewers.chart.cumulative'),
      line: { color: 'var(--node-source)', width: 2 },
      fill: 'tozeroy',
      fillcolor: 'rgba(74, 144, 217, 0.15)',
    },
  ], [data, t])

  return (
    <Plot
      data={traces}
      layout={layout as Partial<Plotly.Layout>}
      config={PLOTLY_CONFIG}
      useResizeHandler
      style={{ width: '100%', height: '100%', minHeight: 300, background: 'var(--bg-base)' }}
    />
  )
}
