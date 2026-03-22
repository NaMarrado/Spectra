export function CanvasContainer() {
  return (
    <div className="relative overflow-hidden" style={{ background: 'var(--bg-base)' }}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--canvas-dot) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Drag nodes from the palette to start building
        </p>
      </div>
    </div>
  )
}
