import React, { useState } from 'react'
import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { PaletteItem } from './palette-item'
import { PaletteTooltip } from './palette-tooltip'

interface PaletteCategoryProps {
  name: string
  color: string
  nodes: NodeTypeDefinition[]
  tooltip?: string
}

export const PaletteCategory = React.memo(function PaletteCategory({ name, color, nodes, tooltip }: PaletteCategoryProps) {
  const [open, setOpen] = useState(true)

  if (nodes.length === 0) return null

  return (
    <div className="mb-0.5">
      <PaletteTooltip text={tooltip ?? ''}>
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 cursor-pointer text-[11.5px] font-medium select-none"
          style={{ color: 'var(--text-secondary)' }}
          onClick={() => setOpen(!open)}
        >
          <span className="text-[10px] opacity-50" style={{ transform: open ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }}>
            &#9654;
          </span>
          <span className="w-[7px] h-[7px] rounded-full flex-shrink-0" style={{ background: color }} />
          {name}
          <span className="ml-auto text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
            {nodes.length}
          </span>
        </div>
      </PaletteTooltip>
      {open && (
        <div className="px-2 pb-1">
          {nodes.map((node) => (
            <PaletteItem key={node.id} node={node} color={color} />
          ))}
        </div>
      )}
    </div>
  )
})
