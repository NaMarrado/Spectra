import { useState } from 'react'
import { useThemeToggle } from '../../../hooks/use-theme'
import { useGraphStore } from '../../../stores/graph-store'
import { useUIStore } from '../../../stores/ui-store'
import { useProjectStore } from '../../../stores/project-store'
import { useViewerStore } from '../../../stores/viewer-store'
import { useT } from '@spectra/i18n'
import { ViewSwitcher } from '../../view-switcher/components/view-switcher'
import { useAvailableViews } from '../../view-switcher/hooks/use-available-views'
import { useRunHandler } from '../hooks/use-run-handler'
import { saveToLocalStorage } from '../../../hooks/use-autosave'
import { SettingsModal } from '../../settings/components/settings-modal'

export function ToolbarContainer() {
  const { theme, toggle } = useThemeToggle()
  const { t, locale, setLocale } = useT()
  const canUndo = useGraphStore((s) => s.canUndo)
  const canRedo = useGraphStore((s) => s.canRedo)
  const undo = useGraphStore((s) => s.undo)
  const redo = useGraphStore((s) => s.redo)
  const saveAs = useProjectStore((s) => s.saveAs)
  const fileName = useProjectStore((s) => s.fileName)
  const isDirty = useProjectStore((s) => s.isDirty)
  const activeView = useViewerStore((s) => s.activeView)
  const isCanvasMode = activeView === 'canvas'
  const { handleRun, handleCancel, simStatus } = useRunHandler()
  const [showFreeConfirm, setShowFreeConfirm] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  useAvailableViews()

  const handleFreeMemory = async () => {
    setShowFreeConfirm(false)
    try {
      await window.spectra?.simulation?.restartEngine()
    } catch {}
  }

  return (
    <div
      className="flex items-center px-3 gap-1 h-[42px] flex-shrink-0 select-none"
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
        className="flex items-center justify-center gap-1 w-[72px] h-7 rounded text-[11px] font-semibold whitespace-nowrap"
        style={{
          background: simStatus === 'running' ? 'var(--error)' : 'var(--text-primary)',
          color: simStatus === 'running' ? '#fff' : 'var(--bg-abyss)',
        }}
        onClick={simStatus === 'running' ? handleCancel : handleRun}
      >
        {simStatus === 'running' && <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin flex-shrink-0" />}
        {simStatus === 'running' ? t('common.stop') : t('common.run')}
      </button>

      <ViewSwitcher />

      <div className="flex-1" />

      {isCanvasMode && (
        <div className="flex items-center gap-0.5 mr-2 pr-2" style={{ borderRight: '1px solid var(--border-subtle)' }}>
          <ToolbarBtn title={t('common.undo')} disabled={!canUndo} onClick={undo}>{t('common.undo')}</ToolbarBtn>
          <ToolbarBtn title={t('common.redo')} disabled={!canRedo} onClick={redo}>{t('common.redo')}</ToolbarBtn>
          <ToolbarBtn title={t('common.save')} onClick={saveToLocalStorage}>{t('common.save')}</ToolbarBtn>
          <ToolbarBtn title={t('common.export')} onClick={saveAs}>{t('common.export')}</ToolbarBtn>
        </div>
      )}

      <div className="relative flex items-center">
        <button
          onClick={() => setShowFreeConfirm(true)}
          className="h-7 w-7 rounded flex items-center justify-center"
          style={{ background: 'var(--bg-hover)', color: 'var(--text-muted)' }}
          title={t('toolbar.free_memory')}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M2,8 A6,6 0 1,1 8,14" /><polyline points="2,4 2,8 6,8" />
          </svg>
        </button>
        {showFreeConfirm && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowFreeConfirm(false)} />
            <div
              className="absolute right-0 top-full mt-2 z-50 rounded-xl p-6 space-y-4"
              style={{ width: 420, background: 'var(--bg-raised)', border: '1px solid var(--border-strong)', boxShadow: '0 12px 48px rgba(0,0,0,0.5)' }}
            >
              <div className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                {t('toolbar.free_memory_title')}
              </div>
              <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {t('toolbar.free_memory_desc')}
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  className="h-8 px-4 rounded text-[12px]"
                  style={{ color: 'var(--text-muted)' }}
                  onClick={() => setShowFreeConfirm(false)}
                >
                  {t('toolbar.cancel')}
                </button>
                <button
                  className="h-8 px-4 rounded text-[12px] font-semibold"
                  style={{ background: 'var(--error)', color: '#fff' }}
                  onClick={handleFreeMemory}
                >
                  {t('toolbar.confirm')}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <button
        onClick={() => setLocale(locale === 'en' ? 'cs' : 'en')}
        className="h-7 px-2 rounded text-[11px] font-semibold uppercase"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        title={t('common.switch_language')}
      >
        {locale}
      </button>

      <button
        onClick={toggle}
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        title={theme === 'dark' ? t('toolbar.theme_switch_dark') : t('toolbar.theme_switch_light')}
      >
        {theme === 'dark' ? '\u263D' : '\u2600'}
      </button>

      <button
        onClick={() => setShowSettings(true)}
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        title={t('settings.title')}
      >
        {'\u2699'}
      </button>
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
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
