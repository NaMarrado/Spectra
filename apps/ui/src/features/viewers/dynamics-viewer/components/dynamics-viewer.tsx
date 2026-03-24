import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { getPlotlyLayout, PLOTLY_CONFIG, TRACE_COLORS } from '../../utils/plotly-theme'
import { useDynamicsData } from '../hooks/use-dynamics-data'

export function DynamicsViewer() {
  const { t } = useT()
  const data = useDynamicsData()

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const times = data.populations.map((p) => p.time)
  const traces: Plotly.Data[] = []
  for (let i = 0; i < data.num_states; i++) {
    traces.push({ x: times, y: data.populations.map((p) => p[`state_${i}`]), type: 'scatter', mode: 'lines', name: `|${i}\u27E9`, line: { color: TRACE_COLORS[i % TRACE_COLORS.length], width: 2 } })
  }

  return (
    <div className="flex-1 p-4">
      <Plot data={traces} layout={getPlotlyLayout({ xaxis: { title: 'Time' }, yaxis: { title: 'Population' } }) as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
