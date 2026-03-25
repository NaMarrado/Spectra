import { useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useT } from '@spectra/i18n'
import type { ElectricalData } from '../hooks/use-electrical-data'
import { useViewerStore } from '../../../../stores/viewer-store'

interface IVCurveChartProps {
  data: ElectricalData
}

export function IVCurveChart({ data }: IVCurveChartProps) {
  const { t } = useT()
  const chartRange = useViewerStore((s) => s.chartRange)

  const layout = useViewerLayout({
    xaxis: { title: t('viewers.chart.voltage') },
    yaxis: { title: t('viewers.chart.current_unit'), side: 'left' },
    yaxis2: { title: t('viewers.chart.power_unit'), side: 'right', overlaying: 'y' },
    shapes: [{ type: 'line', x0: 0, x1: 1, xref: 'paper', y0: 0, y1: 0, yref: 'y', line: { color: 'var(--border-default)', dash: 'dash' } }],
  })

  const curveData = useMemo(() => {
    const points: { voltage: number; current: number; power: number }[] = []
    const voc = data.Voc_V
    const jsc = data.Jsc_mA_cm2
    const step = chartRange.step && chartRange.step > 0 ? chartRange.step : voc / 200
    for (let v = 0; v <= voc; v += step) {
      const j = jsc * (1 - Math.exp((v - voc) / (voc * 0.04)))
      const p = v * Math.max(0, j)
      points.push({ voltage: Math.round(v * 10000) / 10000, current: Math.round(Math.max(0, j) * 1000) / 1000, power: Math.round(p * 1000) / 1000 })
    }
    return points
  }, [data, chartRange.step])

  const filtered = useMemo(() => {
    let d = curveData
    if (chartRange.xMin !== null) d = d.filter((p) => p.voltage >= chartRange.xMin!)
    if (chartRange.xMax !== null) d = d.filter((p) => p.voltage <= chartRange.xMax!)
    return d
  }, [curveData, chartRange.xMin, chartRange.xMax])

  const traces = useMemo(() => {
    const voltage = filtered.map((d) => d.voltage)
    return [
      { x: voltage, y: filtered.map((d) => d.current), type: 'scattergl', mode: 'lines', name: t('viewers.chart.current'), line: { color: 'var(--node-solver)', width: 2 }, yaxis: 'y' },
      { x: voltage, y: filtered.map((d) => d.power), type: 'scattergl', mode: 'lines', name: t('viewers.chart.power'), line: { color: 'var(--node-source)', width: 2 }, yaxis: 'y2' },
    ]
  }, [filtered, t])

  return (
    <ChartWrapper>
      <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </ChartWrapper>
  )
}
