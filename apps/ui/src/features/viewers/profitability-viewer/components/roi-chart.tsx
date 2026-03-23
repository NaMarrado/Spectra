import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { useT } from '@spectra/i18n'
import type { CashflowPoint } from '../hooks/use-profitability-data'

interface ROIChartProps {
  data: CashflowPoint[]
  currency: string
}

export function ROIChart({ data, currency }: ROIChartProps) {
  const { t } = useT()

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 30, bottom: 25, left: 20 }} accessibilityLayer={false}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis
          dataKey="year"
          stroke="var(--text-muted)"
          fontSize={11}
          fontFamily="JetBrains Mono"
          label={{ value: t('viewers.chart.year'), position: 'insideBottom', offset: -10, fill: 'var(--text-muted)', fontSize: 12, className: 'no-focus-label' }}
        />
        <YAxis
          stroke="var(--text-muted)"
          fontSize={11}
          fontFamily="JetBrains Mono"
          tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
          label={{ value: `${t('viewers.chart.cumulative')} (${currency})`, angle: -90, position: 'insideLeft', offset: 5, fill: 'var(--text-muted)', fontSize: 12, className: 'no-focus-label' }}
        />
        <Tooltip
          contentStyle={{
            background: 'var(--bg-raised)',
            border: '1px solid var(--border-default)',
            borderRadius: 6,
            fontSize: 12,
            fontFamily: 'JetBrains Mono',
          }}
          formatter={(value: number) => [`${value.toLocaleString()} ${currency}`, t('viewers.chart.cumulative')]}
          labelFormatter={(v: number) => `${t('viewers.chart.year')} ${v}`}
        />
        <ReferenceLine y={0} stroke="var(--text-muted)" strokeDasharray="3 3" />
        <defs>
          <linearGradient id="roiGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--node-source)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--node-source)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="cumulative"
          stroke="var(--node-source)"
          strokeWidth={2}
          fill="url(#roiGradient)"
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
