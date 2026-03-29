import { useState } from 'react'

interface NodeHeaderProps {
  name: string
  icon: string
  color: string
  description?: string
  descriptionLabel?: string
}

export function NodeHeader({ name, icon, color, description }: NodeHeaderProps) {
  const [descOpen, setDescOpen] = useState(false)

  return (
    <div
      className="relative"
      style={{
        background: color,
        borderRadius: '4px 4px 0 0',
        margin: '-2px -2px 0 -2px',
        padding: '0 2px',
      }}
    >
      <div className="flex items-center gap-2 px-3.5 py-2 text-[13px] font-semibold"
        style={{ color: '#fff', textShadow: '0 1px 2px rgba(0,0,0,0.4)' }}
      >
        <span className="text-sm opacity-80">{icon}</span>
        <span>{name}</span>
        {description && (
          <button
            onClick={(e) => { e.stopPropagation(); setDescOpen(!descOpen) }}
            className="ml-auto text-[9px] opacity-60 hover:opacity-100"
            style={{ color: '#fff' }}
          >
            {descOpen ? '\u25B2' : '\u25BC'}
          </button>
        )}
      </div>
      {descOpen && description && (
        <div
          className="absolute left-1/2 -translate-x-1/2 w-[220px] rounded-md px-3 py-2 text-[10.5px] leading-relaxed pointer-events-none select-none"
          style={{
            bottom: '100%',
            marginBottom: 6,
            background: 'var(--bg-raised)',
            border: '1px solid var(--border-default)',
            color: 'var(--text-secondary)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            zIndex: 100,
          }}
        >
          {description}
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              top: '100%',
              width: 0,
              height: 0,
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderTop: '6px solid var(--border-default)',
            }}
          />
        </div>
      )}
    </div>
  )
}
