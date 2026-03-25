import { useT } from '@spectra/i18n'
import { useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { usePowerSpectrumData } from '../hooks/use-power-spectrum-data'
import { useViewerStore } from '../../../../stores/viewer-store'
import { interpolate1D } from '../../utils/interpolate'

export function PowerSpectrumViewer() {
  const { t } = useT()
  const data = usePowerSpectrumData()
  const layout = useViewerLayout({ xaxis: { title: '\u03C9' }, yaxis: { title: 'S(\u03C9)' } })

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const step = useViewerStore((s) => s.chartRange.step)

  const traces = useMemo<Plotly.Data[]>(() => {
    let w = data.wlist, s = data.spectrum
    if (step && step > 0) { const r = interpolate1D(w, [s], step); w = r.x; s = r.ys[0] }
    return [{ x: w, y: s, type: 'scattergl', mode: 'lines', name: 'S(\u03C9)', line: { color: '#4a90d9', width: 2 } }]
  }, [data, step])

  return (
    <div className="flex-1 flex flex-col p-4">
      <ChartWrapper>
        <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
      </ChartWrapper>
    </div>
  )
}
