import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useMatrixData } from '../hooks/use-matrix-data'

export function MatrixViewer() {
  const { t } = useT()
  const data = useMatrixData()

  const is2D = data ? data.shape.length >= 2 : false
  const layout = useViewerLayout(is2D ? { yaxis: { autorange: 'reversed' } } : {})

  const traces = useMemo(() => {
    if (!data) return []
    return is2D
      ? [{ z: data.data as number[][], type: 'heatmap', colorscale: 'Viridis' }]
      : [{ y: data.data as number[], type: 'bar', marker: { color: '#4a90d9' } }]
  }, [data, is2D])

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  return (
    <div className="flex-1 flex flex-col p-4">
      <ChartWrapper>
        <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
      </ChartWrapper>
    </div>
  )
}
