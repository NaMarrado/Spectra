import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG, TRACE_COLORS } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useDynamicsData } from '../hooks/use-dynamics-data'
import { useViewerStore } from '../../../../stores/viewer-store'
import { interpolate1D } from '../../utils/interpolate'

export function DynamicsViewer() {
  const { t } = useT()
  const data = useDynamicsData()
  const layout = useViewerLayout({ xaxis: { title: 'Time' }, yaxis: { title: 'Population' } })

  const step = useViewerStore((s) => s.chartRange.step)

  const traces = useMemo(() => {
    if (!data) return []
    let times = data.populations.map((p) => p.time)
    const stateArrays = Array.from({ length: data.num_states }, (_, i) => data.populations.map((p) => p[`state_${i}`] as number))

    if (step && step > 0) {
      const { x, ys } = interpolate1D(times, stateArrays, step)
      return ys.map((y, i) => ({ x, y, type: 'scattergl' as const, mode: 'lines' as const, name: `|${i}\u27E9`, line: { color: TRACE_COLORS[i % TRACE_COLORS.length], width: 2 } }))
    }

    return stateArrays.map((y, i) => ({ x: times, y, type: 'scattergl' as const, mode: 'lines' as const, name: `|${i}\u27E9`, line: { color: TRACE_COLORS[i % TRACE_COLORS.length], width: 2 } }))
  }, [data, step])

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  return (
    <div className="flex-1 flex flex-col p-4">
      <ChartWrapper>
        <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
      </ChartWrapper>
    </div>
  )
}
