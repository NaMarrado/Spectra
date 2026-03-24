import { useState, useMemo } from 'react'
import { Plot } from '../../../../lib/plot-component'
import { useStableLayout, PLOTLY_CONFIG } from '../../utils/plotly-theme'
import { useT } from '@spectra/i18n'
import { useSpectrumData, type SpectrumPoint } from '../hooks/use-spectrum-data'
import { useViewerStore } from '../../../../stores/viewer-store'

function interpolateSpectrum(data: SpectrumPoint[], step: number): SpectrumPoint[] {
  if (data.length < 2 || step <= 0) return data
  const minWl = data[0].wavelength
  const maxWl = data[data.length - 1].wavelength
  const result: SpectrumPoint[] = []
  for (let wl = minWl; wl <= maxWl; wl += step) {
    let lo = 0
    let hi = data.length - 1
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1
      if (data[mid].wavelength <= wl) lo = mid; else hi = mid
    }
    const d0 = data[lo]
    const d1 = data[hi]
    const frac = d1.wavelength === d0.wavelength ? 0 : (wl - d0.wavelength) / (d1.wavelength - d0.wavelength)
    result.push({
      wavelength: Math.round(wl * 100) / 100,
      absorption: Math.round((d0.absorption + frac * (d1.absorption - d0.absorption)) * 100) / 100,
      reflection: Math.round((d0.reflection + frac * (d1.reflection - d0.reflection)) * 100) / 100,
    })
  }
  return result
}

export function SpectrumViewer() {
  const { t } = useT()
  const spectrumData = useSpectrumData()
  const [showAbsorption, setShowAbsorption] = useState(true)
  const [showReflection, setShowReflection] = useState(true)
  const chartRange = useViewerStore((s) => s.chartRange)

  const layout = useStableLayout({
    xaxis: { title: t('results.chart.x_label') },
    yaxis: { title: t('results.chart.y_label'), range: [chartRange.yMin ?? 0, chartRange.yMax ?? 100] },
  })

  const processedData = useMemo(() => {
    if (!spectrumData) return null
    let data = spectrumData.data
    if (chartRange.step && chartRange.step > 0) data = interpolateSpectrum(data, chartRange.step)
    if (chartRange.xMin !== null) data = data.filter((d) => d.wavelength >= chartRange.xMin!)
    if (chartRange.xMax !== null) data = data.filter((d) => d.wavelength <= chartRange.xMax!)
    return data
  }, [spectrumData, chartRange.xMin, chartRange.xMax, chartRange.step])

  const traces = useMemo(() => {
    if (!processedData) return []
    const result: Plotly.Data[] = []
    const wl = processedData.map((d) => d.wavelength)
    if (showAbsorption) {
      result.push({ x: wl, y: processedData.map((d) => d.absorption), type: 'scatter', mode: 'lines', name: t('results.chart.absorption'), line: { color: 'var(--node-solver)', width: 2 } })
    }
    if (showReflection) {
      result.push({ x: wl, y: processedData.map((d) => d.reflection), type: 'scatter', mode: 'lines', name: t('results.chart.reflection'), line: { color: 'var(--node-material)', width: 2 } })
    }
    return result
  }, [processedData, showAbsorption, showReflection, t])

  if (!spectrumData || !processedData) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col" tabIndex={-1} style={{ outline: 'none' }}>
      <div className="flex items-center gap-2 px-4 pt-3">
        <ToggleBtn label={t('results.chart.absorption')} active={showAbsorption} color="var(--node-solver)" onClick={() => setShowAbsorption((v) => !v)} />
        <ToggleBtn label={t('results.chart.reflection')} active={showReflection} color="var(--node-material)" onClick={() => setShowReflection((v) => !v)} />
      </div>
      <div className="flex-1 p-4 pt-2">
        <Plot
          data={traces}
          layout={layout as Partial<Plotly.Layout>}
          config={PLOTLY_CONFIG}
          useResizeHandler
          style={{ width: '100%', height: '100%', minHeight: 300, background: 'var(--bg-base)' }}
        />
      </div>
    </div>
  )
}

function ToggleBtn({ label, active, color, onClick }: { label: string; active: boolean; color: string; onClick: () => void }) {
  return (
    <button
      className="flex items-center gap-1.5 h-6 px-2 rounded text-[10px] font-medium"
      style={{
        background: active ? 'var(--bg-hover)' : 'transparent',
        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
        opacity: active ? 1 : 0.5,
      }}
      onClick={onClick}
    >
      <span className="w-2 h-2 rounded-full" style={{ background: color }} />
      {label}
    </button>
  )
}
