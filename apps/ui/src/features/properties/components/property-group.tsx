import { useState, type ReactNode } from 'react'

interface PropertyGroupProps {
  title: string
  children: ReactNode
}

export function PropertyGroup({ title, children }: PropertyGroupProps) {
  const [open, setOpen] = useState(true)

  return (
    <div style={{ borderBottom: '1px solid var(--border-subtle)' }}>
      <div
        className="flex items-center gap-1.5 px-3 py-2 cursor-pointer select-none"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[10px] opacity-50" style={{ transform: open ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }}>
          &#9654;
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          {title}
        </span>
      </div>
      {open && <div className="px-3 pb-3">{children}</div>}
    </div>
  )
}
