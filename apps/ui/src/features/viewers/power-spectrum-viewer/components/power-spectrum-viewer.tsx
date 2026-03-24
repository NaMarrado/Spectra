import { useT } from '@spectra/i18n'
import { useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useStableLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { usePowerSpectrumData } from '../hooks/use-power-spectrum-data'

export function PowerSpectrumViewer() {
  const { t } = useT()
  const data = usePowerSpectrumData()
  const layout = useStableLayout({ xaxis: { title: '\u03C9' }, yaxis: { title: 'S(\u03C9)' } })

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  const traces = useMemo<Plotly.Data[]>(() => [{ x: data.wlist, y: data.spectrum, type: 'scatter', mode: 'lines', name: 'S(\u03C9)', line: { color: '#4a90d9', width: 2 } }], [data])

  return (
    <div className="flex-1 p-4" style={{ minHeight: 300, background: 'var(--bg-base)' }}>
      <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
