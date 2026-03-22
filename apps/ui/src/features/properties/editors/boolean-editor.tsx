interface BooleanEditorProps {
  value: boolean
  onChange: (value: boolean) => void
}

export function BooleanEditor({ value, onChange }: BooleanEditorProps) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="w-8 h-[18px] rounded-full relative cursor-pointer transition-colors"
      style={{
        background: value ? 'var(--text-primary)' : 'var(--bg-surface)',
        border: '1px solid var(--border-default)',
      }}
    >
      <div
        className="w-3 h-3 rounded-full absolute top-[2px] transition-all"
        style={{
          background: value ? 'var(--bg-base)' : 'var(--text-muted)',
          left: value ? 16 : 2,
        }}
      />
    </button>
  )
}
