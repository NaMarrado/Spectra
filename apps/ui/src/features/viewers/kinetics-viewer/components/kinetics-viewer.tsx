import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG, TRACE_COLORS } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useKineticsData } from '../hooks/use-kinetics-data'
import { useViewerStore } from '../../../../stores/viewer-store'
import { interpolate1D } from '../../utils/interpolate'

export function KineticsViewer() {
  const { t } = useT()
  const data = useKineticsData()
  const layout = useViewerLayout({
    xaxis: { title: t('viewers.kinetics.time') },
    yaxis: { title: t('viewers.kinetics.concentration') },
  })

  const step = useViewerStore((s) => s.chartRange.step)

  const traces = useMemo(() => {
    if (!data) return []
    const times = data.data.map((p) => p.time)
    const speciesArrays = data.speciesNames.map((name) =>
      data.data.map((p) => p[name] as number),
    )

    if (step && step > 0) {
      const { x, ys } = interpolate1D(times, speciesArrays, step)
      return ys.map((y, i) => ({
        x,
        y,
        type: 'scattergl' as const,
        mode: 'lines' as const,
        name: data.speciesNames[i],
        line: { color: TRACE_COLORS[i % TRACE_COLORS.length], width: 2 },
      }))
    }

    return speciesArrays.map((y, i) => ({
      x: times,
      y,
      type: 'scattergl' as const,
      mode: 'lines' as const,
      name: data.speciesNames[i],
      line: { color: TRACE_COLORS[i % TRACE_COLORS.length], width: 2 },
    }))
  }, [data, step])

  if (!data) {
    return (
      <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col p-4" style={{ background: 'var(--bg-base)' }}>
      <ChartWrapper>
        <Plot
          data={traces}
          layout={layout as Partial<Plotly.Layout>}
          config={PLOTLY_CONFIG}
          useResizeHandler
          style={{ width: '100%', height: '100%' }}
        />
      </ChartWrapper>
    </div>
  )
}
