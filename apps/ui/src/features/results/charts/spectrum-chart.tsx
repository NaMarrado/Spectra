import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'
import { ResultsEmpty } from '../components/results-empty'

export function SpectrumChart() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)
  const spectrumData = results?.spectrum as { wavelength: number; absorption: number; reflection: number }[] | undefined

  if (!spectrumData || spectrumData.length === 0) {
    return <ResultsEmpty />
  }

  return (
    <div className="flex-1 p-3">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={spectrumData} margin={{ top: 5, right: 20, bottom: 20, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis
            dataKey="wavelength"
            stroke="var(--text-muted)"
            fontSize={10}
            fontFamily="JetBrains Mono"
            label={{ value: t('results.chart.x_label'), position: 'bottom', offset: 5, fill: 'var(--text-muted)', fontSize: 10 }}
          />
          <YAxis
            stroke="var(--text-muted)"
            fontSize={10}
            fontFamily="JetBrains Mono"
            label={{ value: t('results.chart.y_label'), angle: -90, position: 'insideLeft', offset: 0, fill: 'var(--text-muted)', fontSize: 10 }}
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
          />
          <Line type="monotone" dataKey="absorption" stroke="var(--node-solver)" strokeWidth={2} dot={false} name={t('results.chart.absorption')} />
          <Line type="monotone" dataKey="reflection" stroke="var(--node-material)" strokeWidth={2} dot={false} name={t('results.chart.reflection')} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
