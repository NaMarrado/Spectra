import { useMemo } from 'react'
import { useT } from '@spectra/i18n'
import { Plot } from '../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../viewers/utils/plotly-theme'
import { ChartWrapper } from '../../viewers/utils/chart-toolbar'
import { useSimulationStore } from '../../../stores/simulation-store'
import { ResultsEmpty } from '../components/results-empty'

export function SpectrumChart() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)
  const spectrumData = results?.spectrum as { wavelength: number; absorption: number; reflection: number }[] | undefined

  const layout = useViewerLayout({
    xaxis: { title: t('results.chart.x_label') },
    yaxis: { title: t('results.chart.y_label'), range: [0, 100] },
    margin: { t: 10, r: 20, b: 45, l: 50 },
  })

  const traces = useMemo(() => {
    if (!spectrumData || spectrumData.length === 0) return []
    const wl = spectrumData.map((d) => d.wavelength)
    return [
      { x: wl, y: spectrumData.map((d) => d.absorption), type: 'scattergl', mode: 'lines', name: t('results.chart.absorption'), line: { color: 'var(--node-solver)', width: 2 } },
      { x: wl, y: spectrumData.map((d) => d.reflection), type: 'scattergl', mode: 'lines', name: t('results.chart.reflection'), line: { color: 'var(--node-material)', width: 2 } },
    ]
  }, [spectrumData, t])

  if (!spectrumData || spectrumData.length === 0) {
    return <ResultsEmpty />
  }

  return (
    <div className="flex-1 flex flex-col p-3 select-none">
      <ChartWrapper>
        <Plot
          data={traces}
          layout={layout as Partial<Plotly.Layout>}
          config={{ ...PLOTLY_CONFIG, displayModeBar: false }}
          useResizeHandler
          style={{ width: '100%', height: '100%' }}
        />
      </ChartWrapper>
    </div>
  )
}
