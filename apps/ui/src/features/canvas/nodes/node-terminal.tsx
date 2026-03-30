import React, { useState } from 'react'
import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'
import { useSettingsStore } from '../../../stores/settings-store'

const LEVEL_ICON: Record<string, string> = {
  info: '\u25B6',
  warn: '\u26A0',
  error: '\u2717',
  debug: '\u00B7',
}

const LEVEL_COLOR: Record<string, string> = {
  info: 'var(--text-secondary)',
  warn: 'var(--warning)',
  error: 'var(--error)',
  debug: 'var(--text-muted)',
}

interface Props {
  nodeId: string
}

export const NodeTerminal = React.memo(function NodeTerminal({ nodeId }: Props) {
  const { t } = useT()
  const logs = useSimulationStore((s) => s.nodeLogs[nodeId])
  const position = useSettingsStore((s) => s.terminalPosition)
  const [open, setOpen] = useState(false)

  const count = logs?.length ?? 0
  const isLeft = position === 'left'

  const closedIcon = isLeft ? '\u25B6' : '\u25BC'
  const openIcon = isLeft ? '\u25C0' : '\u25B2'

  const popupStyle: React.CSSProperties = isLeft
    ? { top: 0, right: 'calc(100% + 6px)' }
    : { top: '100%', left: 0, marginTop: 6, width: '100%' }

  const arrowStyle: React.CSSProperties = isLeft
    ? {
        top: '50%', left: '100%', marginTop: -6,
        borderTop: '6px solid transparent', borderBottom: '6px solid transparent',
        borderLeft: '6px solid var(--border-default)',
      }
    : {
        bottom: '100%', left: 16,
        borderLeft: '6px solid transparent', borderRight: '6px solid transparent',
        borderBottom: '6px solid var(--border-default)',
      }

  return (
    <div className="mx-2 mb-1.5">
      <button
        className="w-full text-left text-[9.5px] font-mono px-2 py-1 rounded"
        style={{ background: 'var(--bg-deep)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}
        onClick={(e) => { e.stopPropagation(); e.preventDefault(); setOpen(!open) }}
      >
        {open ? openIcon : closedIcon} {t('results.terminal.title')} ({count})
      </button>
      {open && (
        <div
          className="absolute font-mono text-[9px] leading-tight rounded nopan nodrag nowheel"
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
          style={{
            ...popupStyle,
            width: popupStyle.width ?? 350,
            height: 250,
            minWidth: 200,
            minHeight: 100,
            maxWidth: 600,
            maxHeight: 500,
            background: 'var(--bg-abyss)',
            border: '1px solid var(--border-default)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
            zIndex: 200,
            resize: 'both',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            direction: isLeft ? 'rtl' : 'ltr',
          }}
        >
          <div
            className="px-2 py-1 text-[9px] font-semibold uppercase tracking-wider"
            style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--border-subtle)', flexShrink: 0, direction: 'ltr' }}
          >
            {t('results.terminal.title')} ({count})
          </div>
          <div className="flex-1 overflow-y-auto px-1.5 py-1" style={{ direction: 'ltr', userSelect: 'text', cursor: 'text' }}>
            {count === 0 ? (
              <div className="py-4 text-center" style={{ color: 'var(--text-muted)' }}>{t('results.terminal.no_logs')}</div>
            ) : (
              logs!.map((entry, i) => {
                const icon = LEVEL_ICON[entry.level] || '\u25B6'
                const color = LEVEL_COLOR[entry.level] || 'var(--text-secondary)'
                return (
                  <div key={i} className="py-px" style={{ color }}>
                    <span className="mr-1">{icon}</span>
                    <span style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{entry.message}</span>
                  </div>
                )
              })
            )}
          </div>
          <div className="absolute" style={{ ...arrowStyle, width: 0, height: 0 }} />
        </div>
      )}
    </div>
  )
})
