import { useT } from '@spectra/i18n'
import { MetricCard } from '../../summary-viewer/components/metric-card'
import { MetricSection } from '../../summary-viewer/components/metric-section'
import { useReactionData, type SpeciesEntry } from '../hooks/use-reaction-data'

function subscriptFormula(formula: string): string {
  return formula.replace(/([A-Za-z\)])(\d+)/g, (_, letter, digits) =>
    `${letter}${digits.split('').map((d: string) => '₀₁₂₃₄₅₆₇₈₉'[parseInt(d)] ?? d).join('')}`,
  )
}

function SpeciesChips({ species, title }: { species: SpeciesEntry[]; title: string }) {
  if (!species || species.length === 0) return null
  return (
    <div className="mb-4">
      <div className="text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
        {title}
      </div>
      <div className="flex flex-wrap gap-2">
        {species.map((s, i) => {
          const label = s.formula ? subscriptFormula(s.formula) : s.name || '?'
          const coeff = s.stoichiometry && s.stoichiometry !== 1 ? `${s.stoichiometry}` : ''
          return (
            <div
              key={i}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-mono"
              style={{ background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
            >
              {coeff && <span style={{ color: 'var(--text-muted)' }}>{coeff}</span>}
              <span>{label}</span>
              {s.phase && (
                <span className="text-[9px] uppercase" style={{ color: 'var(--text-muted)' }}>({s.phase})</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function SpeciesTable({ reactants, products }: { reactants: SpeciesEntry[]; products: SpeciesEntry[] }) {
  const { t } = useT()
  const all = [
    ...reactants.map((s) => ({ ...s, role: 'reactant' as const })),
    ...products.map((s) => ({ ...s, role: 'product' as const })),
  ]
  if (all.length === 0) return null

  return (
    <MetricSection title={t('viewers.reaction.species')}>
      <div className="col-span-full rounded-lg overflow-hidden" style={{ border: '1px solid var(--border-subtle)' }}>
        <table className="w-full text-[11px]">
          <thead>
            <tr style={{ background: 'var(--bg-surface)' }}>
              <th className="px-3 py-2 text-left font-medium" style={{ color: 'var(--text-muted)' }}>{t('viewers.reaction.formula')}</th>
              <th className="px-3 py-2 text-left font-medium" style={{ color: 'var(--text-muted)' }}>{t('viewers.reaction.stoichiometry')}</th>
              <th className="px-3 py-2 text-left font-medium" style={{ color: 'var(--text-muted)' }}>{t('viewers.reaction.phase')}</th>
              <th className="px-3 py-2 text-left font-medium" style={{ color: 'var(--text-muted)' }}>{t('viewers.reaction.role')}</th>
            </tr>
          </thead>
          <tbody>
            {all.map((s, i) => (
              <tr key={i} style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <td className="px-3 py-1.5 font-mono" style={{ color: 'var(--text-primary)' }}>
                  {s.formula ? subscriptFormula(s.formula) : s.name || '-'}
                </td>
                <td className="px-3 py-1.5 font-mono" style={{ color: 'var(--text-primary)' }}>
                  {s.stoichiometry ?? '-'}
                </td>
                <td className="px-3 py-1.5 font-mono" style={{ color: 'var(--text-primary)' }}>
                  {s.phase || '-'}
                </td>
                <td className="px-3 py-1.5" style={{ color: s.role === 'reactant' ? 'var(--error)' : 'var(--success)' }}>
                  {s.role === 'reactant' ? t('viewers.reaction.reactant_role') : t('viewers.reaction.product_role')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MetricSection>
  )
}

export function ReactionViewer() {
  const { t } = useT()
  const data = useReactionData()

  if (!data) {
    return (
      <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  const hasRates = data.rate_forward !== undefined || data.rate_reverse !== undefined || data.activation_energy !== undefined

  return (
    <div className="flex-1 overflow-y-auto p-6" style={{ background: 'var(--bg-base)' }}>
      <div className="mb-6">
        <SpeciesChips species={data.reactants || []} title={t('viewers.reaction.reactants')} />
        {data.products && data.products.length > 0 && (
          <>
            <div className="text-center text-2xl mb-3" style={{ color: 'var(--text-muted)' }}>→</div>
            <SpeciesChips species={data.products} title={t('viewers.reaction.products')} />
          </>
        )}
      </div>

      {hasRates && (
        <MetricSection title={t('viewers.reaction.rate_parameters')}>
          {data.rate_forward !== undefined && (
            <MetricCard label={t('viewers.reaction.rate_forward')} value={data.rate_forward.toPrecision(4)} />
          )}
          {data.rate_reverse !== undefined && (
            <MetricCard label={t('viewers.reaction.rate_reverse')} value={data.rate_reverse.toPrecision(4)} />
          )}
          {data.activation_energy !== undefined && (
            <MetricCard label={t('viewers.reaction.activation_energy')} value={`${data.activation_energy.toPrecision(4)} kJ/mol`} />
          )}
        </MetricSection>
      )}

      <SpeciesTable reactants={data.reactants || []} products={data.products || []} />
    </div>
  )
}
