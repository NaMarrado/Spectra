interface ResultsTabProps {
  label: string
  active: boolean
  onClick: () => void
}

export function ResultsTab({ label, active, onClick }: ResultsTabProps) {
  return (
    <div
      className="h-full flex items-center px-3.5 text-[11.5px] cursor-pointer select-none"
      style={{
        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
        borderBottom: active ? '2px solid var(--text-primary)' : '2px solid transparent',
      }}
      onClick={onClick}
    >
      {label}
    </div>
  )
}
