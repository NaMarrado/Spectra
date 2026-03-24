import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { getPlotlyLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { useMatrixData } from '../hooks/use-matrix-data'

export function MatrixViewer() {
  const { t } = useT()
  const data = useMatrixData()
  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const is2D = data.shape.length >= 2
  const traces: Plotly.Data[] = is2D
    ? [{ z: data.data as number[][], type: 'heatmap', colorscale: 'Viridis' }]
    : [{ y: data.data as number[], type: 'bar', marker: { color: '#4a90d9' } }]

  return (
    <div className="flex-1 p-4">
      <Plot data={traces} layout={getPlotlyLayout(is2D ? { yaxis: { autorange: 'reversed' } } : {}) as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
