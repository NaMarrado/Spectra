import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../../lib/plot-component'
import { useStableLayout, PLOTLY_CONFIG, TRACE_COLORS } from '../../utils/plotly-theme'
import { useFloquetData } from '../hooks/use-floquet-data'

export function FloquetViewer() {
  const { t } = useT()
  const data = useFloquetData()

  const layout = useStableLayout({ xaxis: { visible: false }, yaxis: { title: 'Quasienergy' }, showlegend: true })

  const traces = useMemo(() => {
    if (!data) return []
    return data.energies.map((e, i) => ({
      x: [0, 1], y: [e, e], type: 'scatter' as const, mode: 'lines' as const,
      name: `E${i}`, line: { color: TRACE_COLORS[i % TRACE_COLORS.length], width: 3 },
    }))
  }, [data])

  if (!data) return <div className="flex-1 flex items-center justify-center"><p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>

  return (
    <div className="flex-1 p-4" style={{ minHeight: 300, background: 'var(--bg-base)' }}>
      <Plot data={traces} layout={layout as Partial<Plotly.Layout>} config={PLOTLY_CONFIG} useResizeHandler style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
