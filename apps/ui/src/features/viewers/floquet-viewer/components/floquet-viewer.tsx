import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { getPlotlyLayout, PLOTLY_CONFIG, TRACE_COLORS } from '../../utils/plotly-theme'
import { useFloquetData } from '../hooks/use-floquet-data'

export function FloquetViewer() {
  const { t } = useT()
  const data = useFloquetData()
  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const traces: Plotly.Data[] = data.energies.map((e, i) => ({
    x: [0, 1], y: [e, e], type: 'scatter' as const, mode: 'lines' as const,
    name: `E${i}`, line: { color: TRACE_COLORS[i % TRACE_COLORS.length], width: 3 },
  }))

  return (
    <div className="flex-1 p-4">
      <Plot data={traces} layout={getPlotlyLayout({ xaxis: { visible: false }, yaxis: { title: 'Quasienergy' }, showlegend: true }) as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
