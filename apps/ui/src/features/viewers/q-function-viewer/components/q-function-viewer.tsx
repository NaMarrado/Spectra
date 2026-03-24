import { useT } from '@spectra/i18n'
import { useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useQFunctionData } from '../hooks/use-q-function-data'

export function QFunctionViewer() {
  const { t } = useT()
  const data = useQFunctionData()
  const layout = useViewerLayout({ xaxis: { title: 'x' }, yaxis: { title: 'p' } })

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const traces = useMemo<Plotly.Data[]>(() => [{ x: data.xvec, y: data.yvec, z: data.Q, type: 'contour', colorscale: 'Viridis', contours: { coloring: 'heatmap' } }], [data])

  return (
    <div className="flex-1 flex flex-col p-4">
      <ChartWrapper>
        <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
      </ChartWrapper>
    </div>
  )
}
