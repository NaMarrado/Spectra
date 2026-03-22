import type { DragEvent } from 'react'
import type { NodeTypeDefinition } from '@spectra/graph-engine'

interface PaletteItemProps {
  node: NodeTypeDefinition
  color: string
}

export function PaletteItem({ node, color }: PaletteItemProps) {
  const onDragStart = (event: DragEvent) => {
    event.dataTransfer.setData('application/spectra-node-type', node.id)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="flex items-center gap-2 px-2 py-[5px] rounded cursor-grab text-xs"
      style={{ color: 'var(--text-secondary)' }}
      onMouseOver={(e) => (e.currentTarget.style.background = 'var(--bg-hover)')}
      onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
    >
      <span
        className="w-4 h-4 rounded-[3px] flex items-center justify-center text-[9px] flex-shrink-0"
        style={{ background: `color-mix(in srgb, ${color} 12%, transparent)`, color }}
      >
        {node.icon}
      </span>
      {node.name}
    </div>
  )
}
