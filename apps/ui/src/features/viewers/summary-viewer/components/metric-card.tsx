interface MetricCardProps {
  label: string
  value: string
  highlight?: boolean
}

export function MetricCard({ label, value, highlight }: MetricCardProps) {
  return (
    <div className="rounded-lg p-4" style={{ background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)' }}>
      <div className="text-[11px] mb-1.5" style={{ color: 'var(--text-muted)' }}>{label}</div>
      <div
        className="text-[20px] font-semibold font-mono"
        style={{
          color: highlight ? 'var(--node-source)' : 'var(--text-primary)',
          wordBreak: 'break-all',
          lineHeight: 1.3,
          whiteSpace: 'pre-line',
        }}
      >
        {value}
      </div>
    </div>
  )
}
