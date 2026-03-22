import type { ParamDefinition } from '@spectra/graph-engine'
import { ParamEditor } from '../editors/param-editor'

interface PropertyRowProps {
  param: ParamDefinition
  value: unknown
  onChange: (value: unknown) => void
}

export function PropertyRow({ param, value, onChange }: PropertyRowProps) {
  return (
    <div className="mb-2.5">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>{param.label}</span>
        {param.type === 'number' && (
          <span className="text-[11px] font-mono" style={{ color: 'var(--text-primary)' }}>
            {String(value)}
          </span>
        )}
      </div>
      <ParamEditor param={param} value={value} onChange={onChange} />
    </div>
  )
}
