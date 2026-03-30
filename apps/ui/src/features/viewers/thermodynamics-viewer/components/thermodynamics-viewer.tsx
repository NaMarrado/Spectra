import { useT } from '@spectra/i18n'
import { MetricCard } from '../../summary-viewer/components/metric-card'
import { MetricSection } from '../../summary-viewer/components/metric-section'
import { useThermodynamicsData } from '../hooks/use-thermodynamics-data'

function formatSci(val: number, unit: string): string {
  if (Math.abs(val) < 0.001 || Math.abs(val) > 1e6) {
    return `${val.toExponential(4)} ${unit}`
  }
  return `${val.toPrecision(6)} ${unit}`
}

function DecompositionBar({ deltaH, deltaS, temperature, deltaG }: {
  deltaH: number
  deltaS: number
  temperature: number
  deltaG: number
}) {
  const { t } = useT()
  const tds = -temperature * deltaS
  const absH = Math.abs(deltaH)
  const absTds = Math.abs(tds)
  const total = absH + absTds || 1

  const hWidth = (absH / total) * 100
  const tdsWidth = (absTds / total) * 100

  return (
    <div className="rounded-lg p-4" style={{ background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)' }}>
      <div className="text-[11px] mb-3 font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
        {t('viewers.thermodynamics.decomposition')}
      </div>
      <div className="flex rounded overflow-hidden h-8 mb-3">
        <div
          className="flex items-center justify-center text-[10px] font-mono font-medium"
          style={{ width: `${hWidth}%`, background: '#4a90d9', color: '#fff', minWidth: '2rem' }}
          title={`ΔH = ${deltaH.toPrecision(4)} kJ/mol`}
        >
          ΔH
        </div>
        <div
          className="flex items-center justify-center text-[10px] font-mono font-medium"
          style={{ width: `${tdsWidth}%`, background: '#4ad97a', color: '#000', minWidth: '2rem' }}
          title={`-TΔS = ${tds.toPrecision(4)} kJ/mol`}
        >
          -TΔS
        </div>
      </div>
      <div className="flex justify-between text-[10px] font-mono" style={{ color: 'var(--text-secondary)' }}>
        <span>ΔH = {formatSci(deltaH, 'kJ/mol')}</span>
        <span>-TΔS = {formatSci(tds, 'kJ/mol')}</span>
      </div>
      <div className="mt-2 pt-2 text-[10px] font-mono font-medium" style={{ borderTop: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}>
        ΔG = ΔH - TΔS = {formatSci(deltaG, 'kJ/mol')}
      </div>
    </div>
  )
}

export function ThermodynamicsViewer() {
  const { t } = useT()
  const data = useThermodynamicsData()

  if (!data) {
    return (
      <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-6" style={{ background: 'var(--bg-base)' }}>
      <MetricSection title={t('viewers.thermodynamics.reaction_enthalpy')}>
        <MetricCard label={t('viewers.thermodynamics.delta_h')} value={formatSci(data.delta_H_kJ, '')} />
        <MetricCard label={t('viewers.thermodynamics.delta_s')} value={formatSci(data.delta_S_kJ_K, '')} />
      </MetricSection>

      <MetricSection title={t('viewers.thermodynamics.gibbs_energy')}>
        <MetricCard label={t('viewers.thermodynamics.delta_g')} value={formatSci(data.delta_G_kJ, '')} />
        <MetricCard
          label={data.spontaneous ? t('viewers.thermodynamics.spontaneous') : t('viewers.thermodynamics.non_spontaneous')}
          value={data.spontaneous ? `✓ ${t('common.yes')}` : `✗ ${t('common.no')}`}
          highlight={data.spontaneous}
        />
      </MetricSection>

      <div className="mb-6">
        <DecompositionBar
          deltaH={data.delta_H_kJ}
          deltaS={data.delta_S_kJ_K}
          temperature={data.temperature_K}
          deltaG={data.delta_G_kJ}
        />
      </div>

      <MetricSection title={t('viewers.thermodynamics.equilibrium')}>
        <MetricCard label={t('viewers.thermodynamics.k_eq')} value={data.K_equilibrium.toExponential(4)} />
        <MetricCard label={t('viewers.thermodynamics.temperature')} value={data.temperature_K.toFixed(2)} />
      </MetricSection>
    </div>
  )
}
