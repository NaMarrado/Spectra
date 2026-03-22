import type { ParamDefinition } from '@spectra/graph-engine'

interface NumberEditorProps {
  param: ParamDefinition
  value: number
  onChange: (value: number) => void
}

export function NumberEditor({ param, value, onChange }: NumberEditorProps) {
  return (
    <div className="flex flex-col gap-1">
      <input
        type="number"
        value={value}
        min={param.min}
        max={param.max}
        step={param.step ?? 1}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-7 rounded px-2 text-xs font-mono outline-none"
        style={{
          background: 'var(--bg-base)',
          border: '1px solid var(--border-default)',
          color: 'var(--text-primary)',
        }}
      />
      {param.min !== undefined && param.max !== undefined && (
        <input
          type="range"
          value={value}
          min={param.min}
          max={param.max}
          step={param.step ?? 1}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1 rounded appearance-none cursor-pointer"
          style={{ background: 'var(--bg-surface)' }}
        />
      )}
    </div>
  )
}
