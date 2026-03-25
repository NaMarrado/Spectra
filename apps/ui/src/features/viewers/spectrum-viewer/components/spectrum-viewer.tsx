import { useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useViewerLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { ChartWrapper } from '../../utils/chart-toolbar'
import { useT } from '@spectra/i18n'
import { useSpectrumData } from '../hooks/use-spectrum-data'
import { useViewerStore } from '../../../../stores/viewer-store'
import { interpolate1D } from '../../utils/interpolate'

export function SpectrumViewer() {
  const { t } = useT()
  const spectrumData = useSpectrumData()
  const chartRange = useViewerStore((s) => s.chartRange)

  const layout = useViewerLayout({
    xaxis: { title: t('results.chart.x_label') },
    yaxis: { title: t('results.chart.y_label'), range: [0, 100] },
  })

  const processedData = useMemo(() => {
    if (!spectrumData) return null
    let data = spectrumData.data
    if (chartRange.xMin !== null) data = data.filter((d) => d.wavelength >= chartRange.xMin!)
    if (chartRange.xMax !== null) data = data.filter((d) => d.wavelength <= chartRange.xMax!)
    return data
  }, [spectrumData, chartRange.xMin, chartRange.xMax])

  const traces = useMemo(() => {
    if (!processedData) return []
    let wl = processedData.map((d) => d.wavelength)
    let abs = processedData.map((d) => d.absorption)
    let ref = processedData.map((d) => d.reflection)
    if (chartRange.step && chartRange.step > 0) {
      const r = interpolate1D(wl, [abs, ref], chartRange.step)
      wl = r.x; abs = r.ys[0]; ref = r.ys[1]
    }
    return [
      { x: wl, y: abs, type: 'scattergl', mode: 'lines', name: t('results.chart.absorption'), line: { color: 'var(--node-solver)', width: 2 } },
      { x: wl, y: ref, type: 'scattergl', mode: 'lines', name: t('results.chart.reflection'), line: { color: 'var(--node-material)', width: 2 } },
    ]
  }, [processedData, chartRange.step, t])

  if (!spectrumData || !processedData) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col p-4">
      <ChartWrapper>
        <Plot
          data={traces}
          layout={layout as Partial<Plotly.Layout>}
          config={PLOTLY_CONFIG}
          useResizeHandler
          style={{ width: '100%', height: '100%' }}
        />
      </ChartWrapper>
    </div>
  )
}
