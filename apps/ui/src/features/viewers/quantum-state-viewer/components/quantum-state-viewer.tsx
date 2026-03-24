import { useMemo, useState } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useQuantumStateData } from '../hooks/use-quantum-state-data'

export function QuantumStateViewer() {
  const { t } = useT()
  const data = useQuantumStateData()
  const [view, setView] = useState<'real' | 'imag' | 'magnitude'>('magnitude')

  const layout = useViewerLayout({ yaxis: { autorange: 'reversed' } })

  const traces = useMemo(() => {
    if (!data) return []
    const matrix = view === 'real' ? data.data_real : view === 'imag' ? data.data_imag : data.data_real.map((row, i) => row.map((v, j) => Math.sqrt(v * v + data.data_imag[i][j] * data.data_imag[i][j])))
    return [{ z: matrix, type: 'heatmap', colorscale: 'RdBu', reversescale: true }]
  }, [data, view])

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex gap-2 px-4 pt-3">
        {(['real', 'imag', 'magnitude'] as const).map((v) => (
          <button key={v} onClick={() => setView(v)} className="h-6 px-2 rounded text-[10px] font-medium" style={{ background: view === v ? 'var(--bg-hover)' : 'transparent', color: view === v ? 'var(--text-primary)' : 'var(--text-muted)' }}>{v}</button>
        ))}
      </div>
      <div className="flex-1 flex flex-col p-4">
        <ChartWrapper>
          <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
        </ChartWrapper>
      </div>
    </div>
  )
}
