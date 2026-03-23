import { useMemo } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { useT } from '@spectra/i18n'
import type { ElectricalData } from '../hooks/use-electrical-data'
import { useViewerStore } from '../../../../stores/viewer-store'

interface IVCurveChartProps {
  data: ElectricalData
}

export function IVCurveChart({ data }: IVCurveChartProps) {
  const { t } = useT()
  const chartRange = useViewerStore((s) => s.chartRange)

  const curveData = useMemo(() => {
    const points: { voltage: number; current: number; power: number }[] = []
    const voc = data.Voc_V
    const jsc = data.Jsc_mA_cm2
    const step = chartRange.step && chartRange.step > 0 ? chartRange.step : voc / 200

    for (let v = 0; v <= voc; v += step) {
      const j = jsc * (1 - Math.exp((v - voc) / (voc * 0.04)))
      const p = v * Math.max(0, j)
      points.push({
        voltage: Math.round(v * 10000) / 10000,
        current: Math.round(Math.max(0, j) * 1000) / 1000,
        power: Math.round(p * 1000) / 1000,
      })
    }
    return points
  }, [data, chartRange.step])

  const filteredData = useMemo(() => {
    let d = curveData
    if (chartRange.xMin !== null) d = d.filter((p) => p.voltage >= chartRange.xMin!)
    if (chartRange.xMax !== null) d = d.filter((p) => p.voltage <= chartRange.xMax!)
    return d
  }, [curveData, chartRange.xMin, chartRange.xMax])

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={filteredData} margin={{ top: 10, right: 30, bottom: 25, left: 20 }} accessibilityLayer={false}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis
          dataKey="voltage"
          stroke="var(--text-muted)"
          fontSize={11}
          fontFamily="JetBrains Mono"
          type="number"
          domain={['dataMin', 'dataMax']}
          tickFormatter={(v: number) => v.toFixed(2)}
          label={{ value: t('viewers.chart.voltage'), position: 'insideBottom', offset: -10, fill: 'var(--text-muted)', fontSize: 12, className: 'no-focus-label' }}
        />
        <YAxis
          yAxisId="current"
          stroke="var(--text-muted)"
          fontSize={11}
          fontFamily="JetBrains Mono"
          label={{ value: t('viewers.chart.current_unit'), angle: -90, position: 'insideLeft', offset: 5, fill: 'var(--text-muted)', fontSize: 12, className: 'no-focus-label' }}
        />
        <YAxis
          yAxisId="power"
          orientation="right"
          stroke="var(--text-muted)"
          fontSize={11}
          fontFamily="JetBrains Mono"
          label={{ value: t('viewers.chart.power_unit'), angle: 90, position: 'insideRight', offset: 5, fill: 'var(--text-muted)', fontSize: 12, className: 'no-focus-label' }}
        />
        <Tooltip
          contentStyle={{
            background: 'var(--bg-raised)',
            border: '1px solid var(--border-default)',
            borderRadius: 6,
            fontSize: 12,
            fontFamily: 'JetBrains Mono',
          }}
          formatter={(value: number, name: string) => {
            if (name === t('viewers.chart.current')) return [`${value.toFixed(3)} mA/cm\u00B2`, name]
            return [`${value.toFixed(3)} mW/cm\u00B2`, name]
          }}
          labelFormatter={(v: number) => `${v.toFixed(4)} V`}
        />
        <ReferenceLine yAxisId="current" y={0} stroke="var(--border-default)" />
        <Line yAxisId="current" type="monotone" dataKey="current" stroke="var(--node-solver)" strokeWidth={2} dot={false} name={t('viewers.chart.current')} activeDot={{ r: 3, strokeWidth: 0 }} />
        <Line yAxisId="power" type="monotone" dataKey="power" stroke="var(--node-source)" strokeWidth={2} dot={false} name={t('viewers.chart.power')} activeDot={{ r: 3, strokeWidth: 0 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
