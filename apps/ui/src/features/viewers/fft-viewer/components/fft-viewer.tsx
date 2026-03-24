import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { useStableLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { useFFTData } from '../hooks/use-fft-data'

export function FFTViewer() {
  const { t } = useT()
  const data = useFFTData()

  const layout = useStableLayout({
    grid: { rows: 2, columns: 1, pattern: 'independent' },
    xaxis: { title: 'Frequency' },
    yaxis: { title: 'Magnitude' },
    xaxis2: { title: 'Frequency' },
    yaxis2: { title: 'Phase (rad)' },
  })

  const traces = useMemo(() => {
    if (!data) return []
    return [
      { x: data.frequencies, y: data.magnitudes, type: 'scatter', mode: 'lines', name: 'Magnitude', line: { color: '#4a90d9', width: 2 }, xaxis: 'x', yaxis: 'y' },
      { x: data.frequencies, y: data.phases, type: 'scatter', mode: 'lines', name: 'Phase', line: { color: '#d94a4a', width: 2 }, xaxis: 'x2', yaxis: 'y2' },
    ]
  }, [data])

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  return (
    <div className="flex-1 p-4" style={{ minHeight: 300, background: 'var(--bg-base)' }}>
      <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
