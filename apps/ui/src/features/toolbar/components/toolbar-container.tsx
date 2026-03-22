import { useThemeToggle } from '../../../hooks/use-theme'
import { useT } from '@spectra/i18n'

export function ToolbarContainer() {
  const { theme, toggle } = useThemeToggle()
  const { t } = useT()

  return (
    <div
      className="col-span-3 flex items-center px-3 gap-1"
      style={{ background: 'var(--bg-deep)', borderBottom: '1px solid var(--border-default)' }}
    >
      <div className="flex items-center gap-2 mr-4 pr-4" style={{ borderRight: '1px solid var(--border-subtle)' }}>
        <span className="font-semibold text-sm tracking-wider uppercase" style={{ color: 'var(--text-primary)' }}>
          {t('toolbar.brand')}
        </span>
      </div>

      <button
        className="flex items-center gap-1.5 px-3 h-7 rounded text-xs font-semibold"
        style={{ background: 'var(--text-primary)', color: 'var(--bg-abyss)' }}
      >
        {t('common.run')}
      </button>

      <div className="flex items-center gap-0.5 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <ToolbarBtn title={t('common.undo')}>{t('common.undo')}</ToolbarBtn>
        <ToolbarBtn title={t('common.redo')}>{t('common.redo')}</ToolbarBtn>
      </div>

      <div className="flex items-center gap-0.5 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <ToolbarBtn title={t('common.save')}>{t('common.save')}</ToolbarBtn>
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
