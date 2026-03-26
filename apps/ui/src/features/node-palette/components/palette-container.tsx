import { useT } from '@spectra/i18n'
import { CATEGORY_COLORS, type NodeCategory } from '@spectra/graph-engine'
import { getAllNodeTypes } from '@spectra/node-registry'
import { useUIStore } from '../../../stores/ui-store'
import { PaletteSearch } from './palette-search'
import { PaletteCategory } from './palette-category'
import { PaletteDomainFilter } from './palette-domain-filter'
import { usePaletteSearch } from '../hooks/use-palette-search'
import { useDomainFilter } from '../hooks/use-domain-filter'

const CATEGORIES: { key: NodeCategory; translationKey: string; descKey: string }[] = [
  { key: 'sources', translationKey: 'palette.category.sources', descKey: 'palette.category.sources.desc' },
  { key: 'materials', translationKey: 'palette.category.materials', descKey: 'palette.category.materials.desc' },
  { key: 'structures', translationKey: 'palette.category.structures', descKey: 'palette.category.structures.desc' },
  { key: 'solvers', translationKey: 'palette.category.solvers', descKey: 'palette.category.solvers.desc' },
  { key: 'analysis', translationKey: 'palette.category.analysis', descKey: 'palette.category.analysis.desc' },
  { key: 'optimization', translationKey: 'palette.category.optimization', descKey: 'palette.category.optimization.desc' },
  { key: 'signal-processing', translationKey: 'palette.category.signal-processing', descKey: 'palette.category.signal-processing.desc' },
  { key: 'statistics', translationKey: 'palette.category.statistics', descKey: 'palette.category.statistics.desc' },
  { key: 'interpolation', translationKey: 'palette.category.interpolation', descKey: 'palette.category.interpolation.desc' },
  { key: 'linear-algebra', translationKey: 'palette.category.linear-algebra', descKey: 'palette.category.linear-algebra.desc' },
  { key: 'integration', translationKey: 'palette.category.integration', descKey: 'palette.category.integration.desc' },
  { key: 'transforms', translationKey: 'palette.category.transforms', descKey: 'palette.category.transforms.desc' },
  { key: 'special-functions', translationKey: 'palette.category.special-functions', descKey: 'palette.category.special-functions.desc' },
  { key: 'image-processing', translationKey: 'palette.category.image-processing', descKey: 'palette.category.image-processing.desc' },
  { key: 'spatial', translationKey: 'palette.category.spatial', descKey: 'palette.category.spatial.desc' },
  { key: 'clustering', translationKey: 'palette.category.clustering', descKey: 'palette.category.clustering.desc' },
  { key: 'output', translationKey: 'palette.category.output', descKey: 'palette.category.output.desc' },
  { key: 'utility', translationKey: 'palette.category.utility', descKey: 'palette.category.utility.desc' },
]

export function PaletteContainer() {
  const { t } = useT()
  const allNodes = getAllNodeTypes()
  const { active, isAll, toggleDomain, setAll, filtered: domainFiltered, domainCounts, domains } = useDomainFilter(allNodes)
  const { query, setQuery, filtered } = usePaletteSearch(domainFiltered)
  const togglePalette = useUIStore((s) => s.togglePalette)

  return (
    <div
      className="flex flex-col overflow-hidden h-full select-none"
      style={{ background: 'var(--bg-deep)' }}
    >
      <div className="p-3 pb-2" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="flex items-center justify-between mb-2">
          <button onClick={togglePalette} className="text-[9px] px-1" style={{ color: 'var(--text-muted)' }}>{'\u25C0'}</button>
          <h3 className="text-[10.5px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
            {t('palette.title')}
          </h3>
        </div>
        <PaletteSearch value={query} onChange={setQuery} />
        <PaletteDomainFilter
          domains={domains}
          active={active}
          isAll={isAll}
          domainCounts={domainCounts}
          onToggle={toggleDomain}
          onAll={setAll}
        />
      </div>
      <div className="flex-1 overflow-y-auto py-1.5">
        {CATEGORIES.map((cat) => (
          <PaletteCategory
            key={cat.key}
            name={t(cat.translationKey)}
            color={CATEGORY_COLORS[cat.key]}
            nodes={filtered.filter((n) => n.category === cat.key)}
            tooltip={t(cat.descKey) !== cat.descKey ? t(cat.descKey) : undefined}
          />
        ))}
      </div>
    </div>
  )
}
