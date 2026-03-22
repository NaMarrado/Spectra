export function PropertiesPanel() {
  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{ background: 'var(--bg-deep)', borderLeft: '1px solid var(--border-default)' }}
    >
      <div className="p-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <h3 className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>Properties</h3>
      </div>
      <div className="flex-1 flex items-center justify-center p-4">
        <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
          Select a node to view its properties
        </p>
      </div>
    </div>
  )
}
