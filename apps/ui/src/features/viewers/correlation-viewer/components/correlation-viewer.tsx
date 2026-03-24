import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { getPlotlyLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { useCorrelationData } from '../hooks/use-correlation-data'

export function CorrelationViewer() {
  const { t } = useT()
  const data = useCorrelationData()
  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const traces: Plotly.Data[] = [
    { x: data.taulist, y: data.real, type: 'scatter', mode: 'lines', name: 'Re', line: { color: '#4a90d9', width: 2 } },
    { x: data.taulist, y: data.imag, type: 'scatter', mode: 'lines', name: 'Im', line: { color: '#d94a4a', width: 2 } },
  ]

  return (
    <div className="flex-1 p-4">
      <Plot data={traces} layout={getPlotlyLayout({ xaxis: { title: '\u03C4' }, yaxis: { title: 'C(\u03C4)' } }) as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
