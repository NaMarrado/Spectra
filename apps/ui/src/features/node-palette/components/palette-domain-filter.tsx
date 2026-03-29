import { useState, useRef, useEffect } from 'react'
import { useT } from '@spectra/i18n'

interface PaletteDomainFilterProps {
  domains: string[]
  active: Set<string>
  isAll: boolean
  domainCounts: Record<string, number>
  onToggle: (domain: string) => void
  onAll: () => void
}

const DOMAIN_COLORS: Record<string, string> = {
  quantum: '#8b5cf6',
  optics: '#f59e0b',
  chemistry: '#10b981',
  numpy: '#3b82f6',
  scipy: '#ec4899',
  mathematics: '#6366f1',
  physics: '#ef4444',
  electrical: '#14b8a6',
  thermal: '#f97316',
  materials: '#84cc16',
  ballistics: '#a855f7',
  metamaterials: '#06b6d4',
}

function domainColor(domain: string): string {
  if (DOMAIN_COLORS[domain]) return DOMAIN_COLORS[domain]
  let hash = 0
  for (let i = 0; i < domain.length; i++) hash = domain.charCodeAt(i) + ((hash << 5) - hash)
  return `hsl(${Math.abs(hash) % 360}, 65%, 55%)`
}

export function PaletteDomainFilter({ domains, active, isAll, domainCounts, onToggle, onAll }: PaletteDomainFilterProps) {
  const { t } = useT()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  return (
    <div ref={ref} className="relative mt-1.5">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 w-full h-[30px] rounded-md px-2.5 text-[11px]"
        style={{
          background: 'var(--bg-base)',
          border: '1px solid var(--border-default)',
          color: 'var(--text-secondary)',
        }}
      >
        {isAll ? (
          <span>{t('palette.domains')}</span>
        ) : (
          <div className="flex items-center gap-1 overflow-hidden flex-1">
            {domains.filter((d) => active.has(d)).map((d) => (
              <span
                key={d}
                className="px-1.5 py-0.5 rounded text-[9px] font-medium"
                style={{ background: domainColor(d) + '25', color: domainColor(d) }}
              >
                {t(`palette.domain.${d}`)}
              </span>
            ))}
          </div>
        )}
        <span
          className="ml-auto text-[9px]"
          style={{
            color: 'var(--text-primary)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.15s ease',
          }}
        >
          {'\u25B4'}
        </span>
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 top-[30px] z-50 rounded-md py-1 shadow-lg"
          style={{
            background: 'var(--bg-base)',
            border: '1px solid var(--border-default)',
          }}
        >
          <label
            className="flex items-center gap-2 px-3 py-1.5 cursor-pointer text-[11px] font-medium"
            style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border-subtle)' }}
          >
            <input
              type="checkbox"
              checked={isAll}
              onChange={onAll}
              className="accent-[var(--text-primary)]"
            />
            {t('palette.domains_all')}
          </label>

          {domains.map((d) => (
            <label
              key={d}
              className="flex items-center gap-2 px-3 py-1.5 cursor-pointer text-[11px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              <input
                type="checkbox"
                checked={active.has(d)}
                onChange={() => onToggle(d)}
                className="accent-[var(--text-primary)]"
              />
              <span className="w-[6px] h-[6px] rounded-full" style={{ background: domainColor(d) }} />
              {t(`palette.domain.${d}`)}
              <span className="ml-auto font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                {domainCounts[d] ?? 0}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
