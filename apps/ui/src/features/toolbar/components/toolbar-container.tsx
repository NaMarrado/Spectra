import { useThemeToggle } from '../../../hooks/use-theme'
import { useGraphStore } from '../../../stores/graph-store'
import { useUIStore } from '../../../stores/ui-store'
import { useProjectStore } from '../../../stores/project-store'
import { useT } from '@spectra/i18n'

export function ToolbarContainer() {
  const { theme, toggle } = useThemeToggle()
  const { t } = useT()
  const zoom = useUIStore((s) => s.zoom)
  const canUndo = useGraphStore((s) => s.canUndo)
  const canRedo = useGraphStore((s) => s.canRedo)
  const undo = useGraphStore((s) => s.undo)
  const redo = useGraphStore((s) => s.redo)
  const save = useProjectStore((s) => s.save)
  const fileName = useProjectStore((s) => s.fileName)
  const isDirty = useProjectStore((s) => s.isDirty)

  return (
    <div
      className="col-span-3 flex items-center px-3 gap-1"
      style={{ background: 'var(--bg-deep)', borderBottom: '1px solid var(--border-default)' }}
    >
      <div className="flex items-center gap-2 mr-4 pr-4" style={{ borderRight: '1px solid var(--border-subtle)' }}>
        <span className="font-semibold text-sm tracking-wider uppercase" style={{ color: 'var(--text-primary)' }}>
          {t('toolbar.brand')}
        </span>
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
          — {fileName}{isDirty ? ' *' : ''}
        </span>
      </div>

      <button
        className="flex items-center gap-1.5 px-3 h-7 rounded text-xs font-semibold"
        style={{ background: 'var(--text-primary)', color: 'var(--bg-abyss)' }}
      >
        {t('common.run')}
      </button>

      <div className="flex items-center gap-0.5 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <ToolbarBtn title={t('common.undo')} disabled={!canUndo} onClick={undo}>{t('common.undo')}</ToolbarBtn>
        <ToolbarBtn title={t('common.redo')} disabled={!canRedo} onClick={redo}>{t('common.redo')}</ToolbarBtn>
      </div>

      <div className="flex items-center gap-0.5 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <ToolbarBtn title={t('common.save')} onClick={save}>{t('common.save')}</ToolbarBtn>
      </div>

      <div className="flex-1" />

      <button
        onClick={toggle}
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        title={theme === 'dark' ? t('toolbar.theme_switch_dark') : t('toolbar.theme_switch_light')}
      >
        {theme === 'dark' ? '\u263D' : '\u2600'}
      </button>

      <div className="flex items-center gap-1 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{Math.round(zoom * 100)}%</span>
      </div>
    </div>
  )
}

function ToolbarBtn({ title, children, disabled, onClick }: { title: string; children: React.ReactNode; disabled?: boolean; onClick?: () => void }) {
  return (
    <button
      className="h-7 px-2 rounded text-xs"
      style={{ color: disabled ? 'var(--text-muted)' : 'var(--text-secondary)', opacity: disabled ? 0.4 : 1 }}
      title={title}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
