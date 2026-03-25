import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useFitData } from '../hooks/use-fit-data'
import { useViewerStore } from '../../../../stores/viewer-store'
import { interpolate1D } from '../../utils/interpolate'

export function FitViewer() {
  const { t } = useT()
  const data = useFitData()

  const layout = useViewerLayout(
    data ? {
      grid: { rows: 2, columns: 1, pattern: 'independent', roworder: 'top to bottom' },
      xaxis: { title: 'x' }, yaxis: { title: 'y' },
      xaxis2: { title: 'x' }, yaxis2: { title: 'Residual' },
      annotations: [{ text: `R² = ${data.r_squared.toFixed(6)}`, xref: 'paper', yref: 'paper', x: 0.02, y: 0.98, showarrow: false, font: { size: 12, color: '#4a90d9' } }],
    } : {}
  )

  const step = useViewerStore((s) => s.chartRange.step)

  const traces = useMemo(() => {
    if (!data) return []
    let x = data.x, fit = data.fitted_data, res = data.residuals
    if (step && step > 0) {
      const r = interpolate1D(x, [fit, res], step)
      x = r.x; fit = r.ys[0]; res = r.ys[1]
    }
    return [
      { x, y: fit, type: 'scattergl', mode: 'lines', name: 'Fit', line: { color: '#4a90d9', width: 2 } },
      { x, y: res, type: 'scattergl', mode: 'markers', name: 'Residuals', marker: { color: '#d94a4a', size: 4 }, yaxis: 'y2' },
    ]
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
