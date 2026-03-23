import { useWorkspaceStore } from '../../../stores/workspace-store'
import { useT } from '@spectra/i18n'
import { WorkspaceTab } from './workspace-tab'

export function TabBar() {
  const { t } = useT()
  const workspaces = useWorkspaceStore((s) => s.workspaces)
  const activeId = useWorkspaceStore((s) => s.activeId)
  const setActive = useWorkspaceStore((s) => s.setActive)
  const addWorkspace = useWorkspaceStore((s) => s.addWorkspace)
  const removeWorkspace = useWorkspaceStore((s) => s.removeWorkspace)
  const renameWorkspace = useWorkspaceStore((s) => s.renameWorkspace)

  return (
    <div
      className="flex items-center h-[32px] flex-shrink-0 select-none"
      style={{ background: 'var(--bg-abyss)', borderBottom: '1px solid var(--border-default)' }}
    >
      {workspaces.map((ws) => (
        <WorkspaceTab
          key={ws.id}
          id={ws.id}
          name={ws.name}
          active={ws.id === activeId}
          isDirty={ws.isDirty}
          canClose={workspaces.length > 1}
          onActivate={() => setActive(ws.id)}
          onClose={() => removeWorkspace(ws.id)}
          onRename={(name) => renameWorkspace(ws.id, name)}
        />
      ))}
      <button
        onClick={() => addWorkspace()}
        className="flex items-center justify-center w-8 h-full text-[14px]"
        style={{ color: 'var(--text-muted)' }}
        title={t('workspace.new')}
      >
        +
      </button>
    </div>
  )
}
