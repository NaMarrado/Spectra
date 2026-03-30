import { useState, useRef } from 'react'
import { useT } from '@spectra/i18n'

interface WorkspaceTabProps {
  id: string
  name: string
  active: boolean
  isDirty: boolean
  canClose: boolean
  onActivate: () => void
  onClose: () => void
  onRename: (name: string) => void
  onDuplicate?: () => void
}

export function WorkspaceTab({ id, name, active, isDirty, canClose, onActivate, onClose, onRename, onDuplicate }: WorkspaceTabProps) {
  const [editing, setEditing] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 })
  const inputRef = useRef<HTMLInputElement>(null)
  const { t } = useT()

  const handleDoubleClick = () => {
    setEditing(true)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  const handleBlur = () => setEditing(false)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') setEditing(false)
    e.stopPropagation()
  }

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setMenuPos({ x: e.clientX, y: e.clientY })
    setMenuOpen(true)
  }

  return (
    <>
      <div
        className="flex items-center gap-1 px-3 h-full cursor-pointer text-[11.5px] select-none"
        style={{
          background: active ? 'var(--bg-base)' : 'transparent',
          color: active ? 'var(--text-primary)' : 'var(--text-muted)',
          borderRight: '1px solid var(--border-subtle)',
        }}
        onClick={onActivate}
        onContextMenu={handleContextMenu}
      >
        {editing ? (
          <input
            ref={inputRef}
            className="bg-transparent outline-none text-[11.5px] w-20 nodrag"
            style={{ color: 'var(--text-primary)' }}
            value={name}
            onChange={(e) => onRename(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <span>{name === 'Untitled' ? t('workspace.untitled') : name}{isDirty ? ' *' : ''}</span>
        )}
      </div>

      {menuOpen && (
        <>
          <div className="fixed inset-0 z-[200]" onClick={() => setMenuOpen(false)} />
          <div
            className="fixed z-[201] rounded-md py-1 min-w-[140px]"
            style={{
              left: menuPos.x,
              top: menuPos.y,
              background: 'var(--bg-raised)',
              border: '1px solid var(--border-strong)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            }}
          >
            <MenuItem label={t('workspace.rename')} onClick={() => { setMenuOpen(false); handleDoubleClick() }} />
            {canClose && <MenuItem label={t('workspace.close')} onClick={() => { setMenuOpen(false); onClose() }} />}
          </div>
        </>
      )}
    </>
  )
}

function MenuItem({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-3 py-1.5 text-[11.5px] hover:bg-[var(--bg-hover)]"
      style={{ color: 'var(--text-secondary)' }}
    >
      {label}
    </button>
  )
}
