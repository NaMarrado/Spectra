import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { getPlotlyLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { useQFunctionData } from '../hooks/use-q-function-data'

export function QFunctionViewer() {
  const { t } = useT()
  const data = useQFunctionData()
  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const traces: Plotly.Data[] = [{ x: data.xvec, y: data.yvec, z: data.Q, type: 'contour', colorscale: 'Viridis', contours: { coloring: 'heatmap' } }]

  return (
    <div className="flex-1 p-4">
      <Plot data={traces} layout={getPlotlyLayout({ xaxis: { title: 'x' }, yaxis: { title: 'p' } }) as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
