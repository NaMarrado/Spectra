import { useT } from '@spectra/i18n'
import { CATEGORY_COLORS, type NodeCategory } from '@spectra/graph-engine'
import { getAllNodeTypes } from '@spectra/node-registry'
import { PaletteSearch } from './palette-search'
import { PaletteCategory } from './palette-category'
import { usePaletteSearch } from '../hooks/use-palette-search'

const CATEGORIES: { key: NodeCategory; translationKey: string }[] = [
  { key: 'sources', translationKey: 'palette.category.sources' },
  { key: 'materials', translationKey: 'palette.category.materials' },
  { key: 'structures', translationKey: 'palette.category.structures' },
  { key: 'solvers', translationKey: 'palette.category.solvers' },
  { key: 'analysis', translationKey: 'palette.category.analysis' },
  { key: 'output', translationKey: 'palette.category.output' },
]

export function PaletteContainer() {
  const { t } = useT()
  const allNodes = getAllNodeTypes()
  const { query, setQuery, filtered } = usePaletteSearch(allNodes)

  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{ background: 'var(--bg-deep)', borderRight: '1px solid var(--border-default)' }}
    >
      <div className="p-3 pb-2" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <h3 className="text-[10.5px] font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
          {t('palette.title')}
        </h3>
        <PaletteSearch value={query} onChange={setQuery} />
      </div>
      <div className="flex-1 overflow-y-auto py-1.5">
        {CATEGORIES.map((cat) => (
          <PaletteCategory
            key={cat.key}
            name={t(cat.translationKey)}
            color={CATEGORY_COLORS[cat.key]}
            nodes={filtered.filter((n) => n.category === cat.key)}
          />
        ))}
      </div>
    </div>
  )
}
