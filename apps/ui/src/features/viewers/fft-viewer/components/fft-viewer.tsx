import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useFFTData } from '../hooks/use-fft-data'
import { useViewerStore } from '../../../../stores/viewer-store'
import { interpolate1D } from '../../utils/interpolate'

export function FFTViewer() {
  const { t } = useT()
  const data = useFFTData()

  const layout = useViewerLayout({
    grid: { rows: 2, columns: 1, pattern: 'independent' },
    xaxis: { title: 'Frequency' },
    yaxis: { title: 'Magnitude' },
    xaxis2: { title: 'Frequency' },
    yaxis2: { title: 'Phase (rad)' },
  })

  const step = useViewerStore((s) => s.chartRange.step)

  const traces = useMemo(() => {
    if (!data) return []
    let freq = data.frequencies, mag = data.magnitudes, ph = data.phases
    if (step && step > 0) {
      const r = interpolate1D(freq, [mag, ph], step)
      freq = r.x; mag = r.ys[0]; ph = r.ys[1]
    }
    return [
      { x: freq, y: mag, type: 'scattergl', mode: 'lines', name: 'Magnitude', line: { color: '#4a90d9', width: 2 }, xaxis: 'x', yaxis: 'y' },
      { x: freq, y: ph, type: 'scattergl', mode: 'lines', name: 'Phase', line: { color: '#d94a4a', width: 2 }, xaxis: 'x2', yaxis: 'y2' },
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
