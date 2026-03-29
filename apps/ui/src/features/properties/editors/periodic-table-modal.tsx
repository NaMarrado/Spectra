import { useRef, useEffect, useCallback } from 'react'
import { useT } from '@spectra/i18n'
import { ELEMENTS, CATEGORY_COLORS, type ElementInfo } from './element-data'

interface PeriodicTableModalProps {
  onSelect: (element: ElementInfo) => void
  onClose: () => void
}

const ELEMENT_BY_NUM = new Map(ELEMENTS.map(el => [el.number, el]))

export function PeriodicTableModal({ onSelect, onClose }: PeriodicTableModalProps) {
  const { t } = useT()
  const gridRef = useRef<HTMLDivElement>(null)
  const numRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLDivElement>(null)
  const symRef = useRef<HTMLDivElement>(null)
  const massRef = useRef<HTMLDivElement>(null)
  const catRef = useRef<HTMLDivElement>(null)
  const lastRef = useRef<number | null>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const onOver = (e: PointerEvent) => {
      const cell = (e.target as HTMLElement).closest<HTMLElement>('[data-el]')
      if (!cell) return
      const n = Number(cell.dataset.el)
      if (n === lastRef.current) return
      lastRef.current = n
      const el = ELEMENT_BY_NUM.get(n)
      if (!el) return
      if (numRef.current) numRef.current.textContent = String(el.number)
      if (nameRef.current) nameRef.current.textContent = el.name
      if (symRef.current) symRef.current.textContent = el.symbol
      if (massRef.current) massRef.current.textContent = `${el.mass.toFixed(3)} u`
      if (catRef.current) {
        catRef.current.textContent = t(`element.category.${el.category}`)
        catRef.current.style.color = CATEGORY_COLORS[el.category] || CATEGORY_COLORS.unknown
      }
    }

    const onLeave = () => {
      lastRef.current = null
      if (numRef.current) numRef.current.textContent = '\u00A0'
      if (nameRef.current) nameRef.current.textContent = '\u00A0'
      if (symRef.current) symRef.current.textContent = '\u00A0'
      if (massRef.current) massRef.current.textContent = '\u00A0'
      if (catRef.current) { catRef.current.textContent = '\u00A0'; catRef.current.style.color = 'transparent' }
    }

    grid.addEventListener('pointerover', onOver)
    grid.addEventListener('pointerleave', onLeave)
    return () => {
      grid.removeEventListener('pointerover', onOver)
      grid.removeEventListener('pointerleave', onLeave)
    }
  }, [t])

  const handleClick = useCallback((e: React.MouseEvent) => {
    const cell = (e.target as HTMLElement).closest<HTMLElement>('[data-el]')
    if (cell) {
      const el = ELEMENT_BY_NUM.get(Number(cell.dataset.el))
      if (el) onSelect(el)
    }
  }, [onSelect])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="rounded-xl overflow-hidden flex flex-col"
        style={{
          width: '85vw',
          maxWidth: 1400,
          height: '85vh',
          maxHeight: 900,
          background: 'var(--bg-raised)',
          border: '1px solid var(--border-strong)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 flex-shrink-0" style={{ borderBottom: '1px solid var(--border-default)' }}>
          <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
            {t('molecule.periodic_table_title')}
          </h2>
          <div className="flex items-center gap-0 whitespace-nowrap flex-shrink-0">
            <div ref={numRef} className="min-w-[36px] text-right text-sm font-bold px-2" style={{ color: 'var(--text-primary)', borderRight: '1px solid var(--border-default)' }}>{'\u00A0'}</div>
            <div ref={nameRef} className="min-w-[130px] text-sm font-medium px-2 truncate" style={{ color: 'var(--text-primary)', borderRight: '1px solid var(--border-default)' }}>{'\u00A0'}</div>
            <div ref={symRef} className="min-w-[36px] text-center text-sm font-bold px-2" style={{ color: 'var(--text-primary)', borderRight: '1px solid var(--border-default)' }}>{'\u00A0'}</div>
            <div ref={massRef} className="min-w-[80px] text-right text-xs font-mono px-2" style={{ color: 'var(--text-secondary)', borderRight: '1px solid var(--border-default)' }}>{'\u00A0'}</div>
            <div ref={catRef} className="min-w-[120px] text-xs px-2" style={{ color: 'transparent' }}>{'\u00A0'}</div>
            <button onClick={onClose} className="text-sm px-3 py-1.5 rounded hover:opacity-70 ml-2" style={{ color: 'var(--text-muted)' }}>✕</button>
          </div>
        </div>

        <style>{`
          .pt-grid { pointer-events: auto; }
          .pt-cell { display:flex; flex-direction:column; align-items:center; justify-content:center; border-radius:4px; cursor:pointer; padding:2px 0; border:1.5px solid; }
          .pt-cell * { pointer-events: none; }
          .pt-cell .pt-num { font-size:9px; line-height:1; }
          .pt-cell .pt-sym { font-size:16px; font-weight:700; line-height:1.2; }
          .pt-cell .pt-mass { font-size:8px; line-height:1; }
          ${ELEMENTS.map(el => {
            const c = CATEGORY_COLORS[el.category] || CATEGORY_COLORS.unknown
            return `.pt-el-${el.number}{grid-row:${el.row};grid-column:${el.col};background:${c}18;border-color:${c}35;color:var(--text-primary)}.pt-el-${el.number} .pt-num,.pt-el-${el.number} .pt-mass{color:var(--text-secondary)}.pt-el-${el.number}:hover{background:${c};border-color:${c};color:#fff}.pt-el-${el.number}:hover .pt-num,.pt-el-${el.number}:hover .pt-mass{color:#fff}`
          }).join('')}
        `}</style>

        <div className="flex-1 px-10 py-6 flex flex-col">
          <div
            ref={gridRef}
            className="pt-grid flex-1"
            onClick={handleClick}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(18, 1fr)', gridTemplateRows: 'repeat(10, 1fr)', gap: 3 }}
          >
            {ELEMENTS.map(el => (
              <div key={el.number} data-el={el.number} className={`pt-cell pt-el-${el.number}`}>
                <span className="pt-num">{el.number}</span>
                <span className="pt-sym">{el.symbol}</span>
                <span className="pt-mass">{el.mass.toFixed(1)}</span>
              </div>
            ))}
            <div style={{ gridRow: 9, gridColumn: '1 / 4', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 8 }}>
              <span className="text-[11px] font-medium" style={{ color: CATEGORY_COLORS.lanthanide }}>{t('element.category.lanthanide')}</span>
            </div>
            <div style={{ gridRow: 10, gridColumn: '1 / 4', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 8 }}>
              <span className="text-[11px] font-medium" style={{ color: CATEGORY_COLORS.actinide }}>{t('element.category.actinide')}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-4 pt-4 flex-shrink-0" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            {Object.entries(CATEGORY_COLORS).filter(([k]) => k !== 'unknown').map(([cat, color]) => (
              <div key={cat} className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full" style={{ background: color }} />
                <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{t(`element.category.${cat}`)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
