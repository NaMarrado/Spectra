import { useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Brush } from 'recharts'
import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'
import { ResultsEmpty } from '../components/results-empty'

export function SpectrumChart() {
  const { t } = useT()

  useEffect(() => {
    document.querySelectorAll('.recharts-brush-traveller, [role="slider"]')
      .forEach((el) => el.setAttribute('tabindex', '-1'))
  })
  const results = useSimulationStore((s) => s.results)
  const spectrumData = results?.spectrum as { wavelength: number; absorption: number; reflection: number }[] | undefined

  if (!spectrumData || spectrumData.length === 0) {
    return <ResultsEmpty />
  }

  return (
    <div className="flex-1 flex flex-col p-3 select-none">
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={spectrumData} margin={{ top: 5, right: 20, bottom: 5, left: 10 }} accessibilityLayer={false}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis
              dataKey="wavelength"
              stroke="var(--text-muted)"
              fontSize={10}
              fontFamily="JetBrains Mono"
              tickFormatter={(v: number) => Math.round(v).toString()}
              minTickGap={50}
            />
          <YAxis
            stroke="var(--text-muted)"
            fontSize={10}
            fontFamily="JetBrains Mono"
            domain={[0, 100]}
            tickCount={5}
            label={{ value: t('results.chart.y_label'), angle: -90, position: 'insideLeft', offset: 0, fill: 'var(--text-muted)', fontSize: 12, tabIndex: -1, className: 'no-focus-label' }}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--bg-raised)',
              border: '1px solid var(--border-default)',
              borderRadius: 6,
              fontSize: 11,
              fontFamily: 'JetBrains Mono',
            }}
            labelStyle={{ color: 'var(--text-primary)' }}
            labelFormatter={(v: number) => `${Math.round(v)} nm`}
            formatter={(value: number, name: string) => [`${value.toFixed(1)}%`, name]}
          />
          <Line type="monotone" dataKey="absorption" stroke="var(--node-solver)" strokeWidth={2} dot={false} name={t('results.chart.absorption')} />
          <Line type="monotone" dataKey="reflection" stroke="var(--node-material)" strokeWidth={2} dot={false} name={t('results.chart.reflection')} />
          <Brush
            dataKey="wavelength"
            height={28}
            stroke="var(--text-muted)"
            fill="var(--bg-base)"
            tickFormatter={(v: number) => Math.round(v).toString()}
            tabIndex={-1}
            className="brush-no-focus"
          />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="text-center text-[13px] pt-1.5 font-mono" style={{ color: 'var(--text-muted)' }}>
        {t('results.chart.x_label')}
      </div>
    </div>
  )
}
