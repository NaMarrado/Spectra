import { useState } from 'react'

interface NodeHeaderProps {
  name: string
  icon: string
  color: string
  description?: string
  descriptionLabel?: string
}

export function NodeHeader({ name, icon, color, description, descriptionLabel }: NodeHeaderProps) {
  const [descOpen, setDescOpen] = useState(false)

  return (
    <div
      style={{
        background: color,
        borderRadius: '4px 4px 0 0',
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
        <div className="px-3.5 pb-2 text-[10.5px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.75)' }}>
          {description}
        </div>
      )}
    </div>
  )
}
