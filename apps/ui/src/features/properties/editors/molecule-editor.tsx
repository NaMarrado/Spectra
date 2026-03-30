import { useState, useCallback, useRef } from 'react'
import { useT } from '@spectra/i18n'
import { PeriodicTableModal } from './periodic-table-modal'
import type { ElementInfo } from './element-data'

interface SearchResult {
  name: string
  formula: string
  cas?: string
  mw: number
  source: string
  [key: string]: unknown
}

interface MoleculeEditorProps {
  value: unknown
  onChange: (value: unknown) => void
  searchHandler: string
}

function SearchSection({ title, source, searchHandler, onSelect }: {
  title: string
  source: string
  searchHandler: string
  onSelect: (r: SearchResult) => void
}) {
  const { t } = useT()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const doSearch = useCallback(async (q: string) => {
    if (!q || q.length < 1) { setResults([]); setOpen(false); return }
    setLoading(true)
    try {
      const res = await (window as unknown as { spectra: { simulation: { search: (p: unknown) => Promise<unknown> } } }).spectra.simulation.search({
        query: q,
        handler: searchHandler,
        source,
      })
      const r = res as { type?: string; payload?: { outputs?: { results?: SearchResult[] } } }
      if (r?.type === 'result' && r.payload?.outputs?.results) {
        setResults(r.payload.outputs.results)
        setOpen(true)
      }
    } catch {
      setResults([])
    }
    setLoading(false)
  }, [searchHandler, source])

  const handleInput = useCallback((val: string) => {
    setQuery(val)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => doSearch(val), source === 'pubchem' ? 600 : 300)
  }, [doSearch, source])

  return (
    <div className="mb-2">
      <div className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
        {title}
      </div>
      <div className="flex gap-1">
        <input
          type="text"
          value={query}
          onChange={(e) => handleInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') doSearch(query) }}
          className="flex-1 h-7 rounded px-2 text-xs outline-none"
          style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
        />
        <button
          onClick={() => doSearch(query)}
          className="h-7 px-2 rounded text-[10px]"
          style={{ background: 'var(--border-default)', color: 'var(--text-primary)' }}
        >
          {loading ? '...' : '\u2315'}
        </button>
      </div>
      {open && results.length > 0 && (
        <div
          className="mt-1 rounded shadow-lg max-h-[150px] overflow-y-auto"
          style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)' }}
        >
          {results.map((r, i) => (
            <button
              key={r.cas || r.formula || i}
              onClick={() => { onSelect(r); setOpen(false); setQuery('') }}
              className="w-full text-left px-2 py-1.5 text-[10px] flex justify-between items-center"
              style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border-subtle)' }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.background = 'var(--bg-hover)' }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.background = 'transparent' }}
            >
              <span className="truncate font-medium">{r.name || r.formula}</span>
              <span className="text-[9px] ml-2 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                {r.formula}{r.mw ? ` \u00B7 ${Number(r.mw).toFixed(1)}` : ''}
              </span>
            </button>
          ))}
        </div>
      )}
      {open && results.length === 0 && !loading && query.length >= 1 && (
        <div className="mt-1 rounded px-2 py-1.5 text-[10px]" style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', color: 'var(--text-muted)' }}>
          {t('molecule.no_results')}
        </div>
      )}
    </div>
  )
}

export function MoleculeEditor({ value, onChange, searchHandler }: MoleculeEditorProps) {
  const { t } = useT()
  const [showTable, setShowTable] = useState(false)
  const selected = value as SearchResult | null

  const handleSelect = useCallback(async (data: SearchResult | ElementInfo) => {
    const w = window as unknown as { spectra?: { simulation?: { search: (p: unknown) => Promise<{ type?: string; payload?: { outputs?: Record<string, unknown> } }> } } }

    if ('number' in data && 'symbol' in data && !('cas' in data)) {
      const el = data as ElementInfo
      try {
        const res = await w.spectra?.simulation?.search({ query: el.symbol, handler: 'element_lookup', source: 'element' })
        if (res?.type === 'result' && res.payload?.outputs?.molecule) {
          onChange(res.payload.outputs.molecule)
        } else {
          onChange({ name: el.name, formula: el.symbol, mw: el.mass, source: 'periodictable' })
        }
      } catch {
        onChange({ name: el.name, formula: el.symbol, mw: el.mass, source: 'periodictable' })
      }
    } else if ((data as SearchResult).needs_lookup) {
      try {
        const res = await w.spectra?.simulation?.search({ query: (data as SearchResult).name, handler: 'molecule_search', source: 'chemicals' })
        const r = res as { type?: string; payload?: { outputs?: { results?: SearchResult[] } } }
        if (r?.type === 'result' && r.payload?.outputs?.results?.[0]) {
          onChange(r.payload.outputs.results[0])
        } else {
          onChange(data)
        }
      } catch {
        onChange(data)
      }
    } else {
      onChange(data)
    }
    setShowTable(false)
  }, [onChange])

  return (
    <div>
      {selected && (
        <div className="mb-2 rounded overflow-hidden" style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)' }}>
          <div className="flex items-center justify-between px-2 py-1.5" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            <span className="text-[11px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              {selected.name || selected.formula}
            </span>
            <span className="text-[9px] font-mono" style={{ color: 'var(--text-muted)' }}>
              {selected.formula}
            </span>
          </div>
          <div className="max-h-[200px] overflow-y-auto">
            {Object.entries(selected).filter(([k, v]) => v !== null && v !== undefined && v !== '' && k !== 'source' && !Array.isArray(v) && typeof v !== 'object').map(([key, val]) => (
              <div key={key} className="flex items-center justify-between px-2 py-0.5 text-[9px]" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ color: 'var(--text-muted)' }}>{key.replace(/_/g, ' ')}</span>
                <span className="font-mono ml-2 text-right" style={{ color: 'var(--text-primary)' }}>
                  {typeof val === 'number' ? (Number.isInteger(val) ? val : Number(val).toPrecision(6)) : String(val)}
                </span>
              </div>
            ))}
            {Object.entries(selected).filter(([, v]) => Array.isArray(v)).map(([key, val]) => (
              <div key={key} className="px-2 py-0.5 text-[9px]" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ color: 'var(--text-muted)' }}>{key.replace(/_/g, ' ')} ({(val as unknown[]).length})</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <SearchSection
        title={t('molecule.search_local')}
        source="chemicals"
        searchHandler={searchHandler}
        onSelect={handleSelect}
      />

      <SearchSection
        title={t('molecule.search_online')}
        source="pubchem"
        searchHandler={searchHandler}
        onSelect={handleSelect}
      />

      <button
        onClick={() => setShowTable(true)}
        className="w-full h-8 rounded text-[11px] font-medium mt-1"
        style={{
          background: 'var(--bg-base)',
          border: '1px solid var(--border-default)',
          color: 'var(--text-secondary)',
        }}
      >
        {t('molecule.open_periodic_table')}
      </button>

      {showTable && (
        <PeriodicTableModal
          onSelect={handleSelect}
          onClose={() => setShowTable(false)}
        />
      )}
    </div>
  )
}
