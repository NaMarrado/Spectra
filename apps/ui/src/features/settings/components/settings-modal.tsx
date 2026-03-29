import { useState, useEffect } from 'react'
import { useT } from '@spectra/i18n'
import { useSettingsStore, type TerminalPosition } from '../../../stores/settings-store'

interface SettingsModalProps {
  onClose: () => void
}

const SECTIONS = ['general'] as const
type Section = typeof SECTIONS[number]

export function SettingsModal({ onClose }: SettingsModalProps) {
  const { t } = useT()
  const [activeSection, setActiveSection] = useState<Section>('general')
  const terminalPosition = useSettingsStore((s) => s.terminalPosition)
  const setTerminalPosition = useSettingsStore((s) => s.setTerminalPosition)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.6)' }}
      onClick={onClose}
    >
      <div
        className="rounded-xl flex flex-col"
        style={{
          width: '70vw',
          height: '60vh',
          minWidth: 500,
          minHeight: 350,
          maxWidth: 900,
          maxHeight: 600,
          background: 'var(--bg-raised)',
          border: '1px solid var(--border-strong)',
          boxShadow: '0 16px 64px rgba(0,0,0,0.6)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between px-5 py-3 flex-shrink-0"
          style={{ borderBottom: '1px solid var(--border-default)' }}
        >
          <h2 className="text-[15px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            {t('settings.title')}
          </h2>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded flex items-center justify-center text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            {'\u2715'}
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div
            className="w-[160px] flex-shrink-0 py-3 px-2 overflow-y-auto"
            style={{ borderRight: '1px solid var(--border-default)', background: 'var(--bg-deep)' }}
          >
            {SECTIONS.map((section) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className="w-full text-left px-3 py-1.5 rounded text-[12px] font-medium"
                style={{
                  background: activeSection === section ? 'var(--bg-hover)' : 'transparent',
                  color: activeSection === section ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                {t(`settings.${section}`)}
              </button>
            ))}
          </div>

          <div className="flex-1 p-5 overflow-y-auto">
            {activeSection === 'general' && (
              <div>
                <h3 className="text-[13px] font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                  {t('settings.terminal_position')}
                </h3>
                <div className="flex items-center gap-3">
                  <select
                    value={terminalPosition}
                    onChange={(e) => setTerminalPosition(e.target.value as TerminalPosition)}
                    className="h-8 px-3 rounded text-[12px]"
                    style={{
                      background: 'var(--bg-deep)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-default)',
                      outline: 'none',
                    }}
                  >
                    <option value="below">{t('settings.terminal_below')}</option>
                    <option value="left">{t('settings.terminal_left')}</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
