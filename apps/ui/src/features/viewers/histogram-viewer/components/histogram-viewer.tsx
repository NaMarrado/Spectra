import { useT } from '@spectra/i18n'
import { useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useHistogramData } from '../hooks/use-histogram-data'

export function HistogramViewer() {
  const { t } = useT()
  const data = useHistogramData()
  const layout = useViewerLayout({ xaxis: { title: 'Value' }, yaxis: { title: 'Count' }, bargap: 0.05 })

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const traces = useMemo<Plotly.Data[]>(() => {
    const centers = data.edges.slice(0, -1).map((e, i) => (e + data.edges[i + 1]) / 2)
    return [{ x: centers, y: data.counts, type: 'bar', marker: { color: '#4a90d9' }, width: data.edges[1] - data.edges[0] }]
  }, [data])

  return (
    <div className="flex-1 flex flex-col p-4">
      <ChartWrapper>
        <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
      </ChartWrapper>
    </div>
  )
}
