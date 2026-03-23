import { useState, useMemo } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts'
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
    if (d1.wavelength === d0.wavelength) {
      result.push({ wavelength: wl, absorption: d0.absorption, reflection: d0.reflection })
    } else {
      const frac = (wl - d0.wavelength) / (d1.wavelength - d0.wavelength)
      result.push({
        wavelength: Math.round(wl * 100) / 100,
        absorption: Math.round((d0.absorption + frac * (d1.absorption - d0.absorption)) * 100) / 100,
        reflection: Math.round((d0.reflection + frac * (d1.reflection - d0.reflection)) * 100) / 100,
      })
    }
  }
  return result
}

export function SpectrumViewer() {
  const { t } = useT()
  const spectrumData = useSpectrumData()
  const [showAbsorption, setShowAbsorption] = useState(true)
  const [showReflection, setShowReflection] = useState(true)
  const chartRange = useViewerStore((s) => s.chartRange)

  const processedData = useMemo(() => {
    if (!spectrumData) return null
    let data = spectrumData.data

    if (chartRange.step && chartRange.step > 0) {
      data = interpolateSpectrum(data, chartRange.step)
    }
    if (chartRange.xMin !== null) data = data.filter((d) => d.wavelength >= chartRange.xMin!)
    if (chartRange.xMax !== null) data = data.filter((d) => d.wavelength <= chartRange.xMax!)
    return data
  }, [spectrumData, chartRange.xMin, chartRange.xMax, chartRange.step])

  if (!spectrumData || !processedData) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  const yDomain: [number, number] = [chartRange.yMin ?? 0, chartRange.yMax ?? 100]

  return (
    <div className="flex-1 flex flex-col" tabIndex={-1} style={{ outline: 'none' }}>
      <div className="flex items-center gap-2 px-4 pt-3">
        <ToggleBtn label={t('results.chart.absorption')} active={showAbsorption} color="var(--node-solver)" onClick={() => setShowAbsorption((v) => !v)} />
        <ToggleBtn label={t('results.chart.reflection')} active={showReflection} color="var(--node-material)" onClick={() => setShowReflection((v) => !v)} />
      </div>
      <div className="flex-1 p-4 pt-2" tabIndex={-1} style={{ outline: 'none' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={processedData} margin={{ top: 10, right: 30, bottom: 25, left: 20 }} accessibilityLayer={false}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis
              dataKey="wavelength"
              stroke="var(--text-muted)"
              fontSize={11}
              fontFamily="JetBrains Mono"
              tickFormatter={(v: number) => Math.round(v).toString()}
              minTickGap={60}
              type="number"
              domain={['dataMin', 'dataMax']}
              label={{ value: t('results.chart.x_label'), position: 'insideBottom', offset: -10, fill: 'var(--text-muted)', fontSize: 12 }}
            />
            <YAxis
              stroke="var(--text-muted)"
              fontSize={11}
              fontFamily="JetBrains Mono"
              domain={yDomain}
              tickCount={6}
              label={{ value: t('results.chart.y_label'), angle: -90, position: 'insideLeft', offset: 5, fill: 'var(--text-muted)', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                background: 'var(--bg-raised)',
                border: '1px solid var(--border-default)',
                borderRadius: 6,
                fontSize: 12,
                fontFamily: 'JetBrains Mono',
              }}
              labelStyle={{ color: 'var(--text-primary)' }}
              labelFormatter={(v: number) => `${v} nm`}
              formatter={(value: number, name: string) => [`${value.toFixed(2)}%`, name]}
            />
            {showAbsorption && (
              <Line type="monotone" dataKey="absorption" stroke="var(--node-solver)" strokeWidth={2} dot={false} name={t('results.chart.absorption')} activeDot={{ r: 3, strokeWidth: 0 }} />
            )}
            {showReflection && (
              <Line type="monotone" dataKey="reflection" stroke="var(--node-material)" strokeWidth={2} dot={false} name={t('results.chart.reflection')} activeDot={{ r: 3, strokeWidth: 0 }} />
            )}
          </LineChart>
        </ResponsiveContainer>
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
