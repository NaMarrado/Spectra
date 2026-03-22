import { useState, useRef, type ReactNode } from 'react'

interface PaletteTooltipProps {
  text: string
  children: ReactNode
}

export function PaletteTooltip({ text, children }: PaletteTooltipProps) {
  const [visible, setVisible] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const timeout = useRef<ReturnType<typeof setTimeout>>(null)

  if (!text) return <>{children}</>

  const clamp = (cx: number, cy: number) => {
    const margin = 8
    const tooltipW = 280
    const tooltipH = 60
    let x = cx + 12
    let y = cy + 16
    if (x + tooltipW > window.innerWidth - margin) x = cx - tooltipW - 12
    if (y + tooltipH > window.innerHeight - margin) y = cy - tooltipH - 8
    if (x < margin) x = margin
    if (y < margin) y = margin
    return { x, y }
  }

  const onMove = (e: React.MouseEvent) => {
    setPos(clamp(e.clientX, e.clientY))
  }

  const onEnter = (e: React.MouseEvent) => {
    setPos(clamp(e.clientX, e.clientY))
    timeout.current = setTimeout(() => setVisible(true), 400)
  }

  const onLeave = () => {
    if (timeout.current) clearTimeout(timeout.current)
    setVisible(false)
  }

  return (
    <div onMouseEnter={onEnter} onMouseLeave={onLeave} onMouseMove={onMove} className="relative">
      {children}
      {visible && (
        <div
          className="fixed z-[100] max-w-[280px] px-3 py-2 rounded-lg text-[12.5px] leading-relaxed pointer-events-none"
          style={{
            left: pos.x,
            top: pos.y,
            background: 'var(--bg-raised)',
            border: '1px solid var(--border-strong)',
            color: 'var(--text-secondary)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
          }}
        >
          {text}
        </div>
      )}
    </div>
  )
}
