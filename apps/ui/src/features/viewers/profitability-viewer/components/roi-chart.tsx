import { useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useT } from '@spectra/i18n'
import { useViewerStore } from '../../../../stores/viewer-store'
import { interpolate1D } from '../../utils/interpolate'
import type { CashflowPoint } from '../hooks/use-profitability-data'

interface ROIChartProps {
  data: CashflowPoint[]
  currency: string
}

export function ROIChart({ data, currency }: ROIChartProps) {
  const { t } = useT()

  const layout = useViewerLayout({
    xaxis: { title: t('viewers.chart.year') },
    yaxis: { title: `${t('viewers.chart.cumulative')} (${currency})`, tickformat: ',.0f' },
    shapes: [{ type: 'line', x0: 0, x1: 1, xref: 'paper', y0: 0, y1: 0, yref: 'y', line: { color: 'var(--text-muted)', dash: 'dash' } }],
  })

  const step = useViewerStore((s) => s.chartRange.step)

  const traces = useMemo(() => {
    let years = data.map((d) => d.year)
    let cum = data.map((d) => d.cumulative)
    if (step && step > 0) { const r = interpolate1D(years, [cum], step); years = r.x; cum = r.ys[0] }
    return [{
      x: years, y: cum, type: 'scatter', mode: 'lines',
      name: t('viewers.chart.cumulative'), line: { color: 'var(--node-source)', width: 2 },
      fill: 'tozeroy', fillcolor: 'rgba(74, 144, 217, 0.15)',
    }]
  }, [data, t, step])

  return (
    <ChartWrapper>
      <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </ChartWrapper>
  )
}
