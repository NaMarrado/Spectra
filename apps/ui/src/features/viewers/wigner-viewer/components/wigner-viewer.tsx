import { useT } from '@spectra/i18n'
import { useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useStableLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { useWignerData } from '../hooks/use-wigner-data'

export function WignerViewer() {
  const { t } = useT()
  const data = useWignerData()
  const layout = useStableLayout({ xaxis: { title: 'x' }, yaxis: { title: 'p' } })

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const traces = useMemo<Plotly.Data[]>(() => [{ x: data.xvec, y: data.yvec, z: data.W, type: 'contour', colorscale: 'RdBu', reversescale: true, contours: { coloring: 'heatmap' } }], [data])

  return (
    <div className="flex-1 p-4" style={{ minHeight: 300, background: 'var(--bg-base)' }}>
      <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
