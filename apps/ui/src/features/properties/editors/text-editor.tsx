interface TextEditorProps {
  value: string
  onChange: (value: string) => void
}

export function TextEditor({ value, onChange }: TextEditorProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-7 rounded px-2 text-xs outline-none"
      style={{
        background: 'var(--bg-base)',
        border: '1px solid var(--border-default)',
        color: 'var(--text-primary)',
      }}
    />
  )
}
