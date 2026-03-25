import { useT } from '@spectra/i18n'
import { useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useCorrelationData } from '../hooks/use-correlation-data'
import { useViewerStore } from '../../../../stores/viewer-store'
import { interpolate1D } from '../../utils/interpolate'

export function CorrelationViewer() {
  const { t } = useT()
  const data = useCorrelationData()
  const layout = useViewerLayout({ xaxis: { title: '\u03C4' }, yaxis: { title: 'C(\u03C4)' } })

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const step = useViewerStore((s) => s.chartRange.step)

  const traces = useMemo<Plotly.Data[]>(() => {
    let tau = data.taulist, re = data.real, im = data.imag
    if (step && step > 0) {
      const r = interpolate1D(tau, [re, im], step)
      tau = r.x; re = r.ys[0]; im = r.ys[1]
    }
    return [
      { x: tau, y: re, type: 'scattergl', mode: 'lines', name: 'Re', line: { color: '#4a90d9', width: 2 } },
      { x: tau, y: im, type: 'scattergl', mode: 'lines', name: 'Im', line: { color: '#d94a4a', width: 2 } },
    ]
  }, [data, step])

  return (
    <div className="flex-1 flex flex-col p-4">
      <ChartWrapper>
        <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
      </ChartWrapper>
    </div>
  )
}
