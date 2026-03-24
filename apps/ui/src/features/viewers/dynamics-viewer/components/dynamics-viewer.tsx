import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { useStableLayout, PLOTLY_CONFIG, TRACE_COLORS } from '../../utils/plotly-theme'
import { useDynamicsData } from '../hooks/use-dynamics-data'

export function DynamicsViewer() {
  const { t } = useT()
  const data = useDynamicsData()
  const layout = useStableLayout({ xaxis: { title: 'Time' }, yaxis: { title: 'Population' } })

  const traces = useMemo(() => {
    if (!data) return []
    const times = data.populations.map((p) => p.time)
    const result: Plotly.Data[] = []
    for (let i = 0; i < data.num_states; i++) {
      result.push({ x: times, y: data.populations.map((p) => p[`state_${i}`]), type: 'scatter', mode: 'lines', name: `|${i}\u27E9`, line: { color: TRACE_COLORS[i % TRACE_COLORS.length], width: 2 } })
    }
    return result
  }, [data])

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  return (
    <div className="flex-1 p-4" style={{ minHeight: 300, background: 'var(--bg-base)' }}>
      <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
