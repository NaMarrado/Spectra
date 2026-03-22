import { useThemeToggle } from '../../../hooks/use-theme'

export function ToolbarContainer() {
  const { theme, toggle } = useThemeToggle()

  return (
    <div
      className="col-span-3 flex items-center px-3 gap-1"
      style={{ background: 'var(--bg-deep)', borderBottom: '1px solid var(--border-default)' }}
    >
      <div className="flex items-center gap-2 mr-4 pr-4" style={{ borderRight: '1px solid var(--border-subtle)' }}>
        <span className="font-semibold text-sm tracking-wider uppercase" style={{ color: 'var(--text-primary)' }}>
          Spectra
        </span>
      </div>

      <button
        className="flex items-center gap-1.5 px-3 h-7 rounded text-xs font-semibold"
        style={{ background: 'var(--text-primary)', color: 'var(--bg-abyss)' }}
      >
        Run
      </button>

      <div className="flex items-center gap-0.5 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <ToolbarBtn title="Undo">Undo</ToolbarBtn>
        <ToolbarBtn title="Redo">Redo</ToolbarBtn>
      </div>

      <div className="flex items-center gap-0.5 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <ToolbarBtn title="Save">Save</ToolbarBtn>
      </div>

      <div className="flex-1" />

      <button
        onClick={toggle}
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      >
        {theme === 'dark' ? '\u263D' : '\u2600'}
      </button>

      <div className="flex items-center gap-1 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>100%</span>
      </div>
    </div>
  )
}

function ToolbarBtn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <button
      className="h-7 px-2 rounded text-xs"
      style={{ color: 'var(--text-secondary)' }}
      title={title}
    >
      {children}
    </button>
  )
}
