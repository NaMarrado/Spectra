interface MetricSectionProps {
  title: string
  children: React.ReactNode
}

export function MetricSection({ title, children }: MetricSectionProps) {
  return (
    <div className="mb-6">
      <div className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>
        {title}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {children}
      </div>
    </div>
  )
}
