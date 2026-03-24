import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { useStableLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { useFitData } from '../hooks/use-fit-data'

export function FitViewer() {
  const { t } = useT()
  const data = useFitData()

  const layout = useStableLayout(
    data ? {
      grid: { rows: 2, columns: 1, pattern: 'independent', roworder: 'top to bottom' },
      xaxis: { title: 'x' }, yaxis: { title: 'y' },
      xaxis2: { title: 'x' }, yaxis2: { title: 'Residual' },
      annotations: [{ text: `R² = ${data.r_squared.toFixed(6)}`, xref: 'paper', yref: 'paper', x: 0.02, y: 0.98, showarrow: false, font: { size: 12, color: '#4a90d9' } }],
    } : {}
  )

  const traces = useMemo(() => {
    if (!data) return []
    return [
      { x: data.x, y: data.fitted_data, type: 'scatter', mode: 'lines', name: 'Fit', line: { color: '#4a90d9', width: 2 } },
      { x: data.x, y: data.residuals, type: 'scatter', mode: 'markers', name: 'Residuals', marker: { color: '#d94a4a', size: 4 }, yaxis: 'y2' },
    ]
  }, [data])

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  return (
    <div className="flex-1 p-4" style={{ minHeight: 300, background: 'var(--bg-base)' }}>
      <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
