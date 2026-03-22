import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { CATEGORY_COLORS } from '@spectra/graph-engine'

interface PropertyHeaderProps {
  typeDef: NodeTypeDefinition
}

export function PropertyHeader({ typeDef }: PropertyHeaderProps) {
  const color = CATEGORY_COLORS[typeDef.category]

  return (
    <div className="flex items-center gap-2 p-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
      <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
        {typeDef.name}
      </span>
      <span
        className="ml-auto text-[10px] font-mono px-1.5 py-0.5 rounded"
        style={{ background: 'var(--bg-surface)', color: 'var(--text-muted)' }}
      >
        {typeDef.id}
      </span>
    </div>
  )
}
