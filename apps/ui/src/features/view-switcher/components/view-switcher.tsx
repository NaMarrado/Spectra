import { useViewerStore } from '../../../stores/viewer-store'
import { useT } from '@spectra/i18n'
import { VIEW_DEFINITIONS } from '../../viewers/types/viewer-types'

export function ViewSwitcher() {
  const { t } = useT()
  const activeView = useViewerStore((s) => s.activeView)
  const availableViews = useViewerStore((s) => s.availableViews)
  const setActiveView = useViewerStore((s) => s.setActiveView)

  if (availableViews.length === 0) return null

  return (
    <div className="flex items-center gap-0.5 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
      <ViewBtn
        label={t('view_switcher.canvas')}
        active={activeView === 'canvas'}
        onClick={() => setActiveView('canvas')}
      />
      {VIEW_DEFINITIONS
        .filter((v) => availableViews.includes(v.id))
        .map((v) => (
          <ViewBtn
            key={v.id}
            label={t(v.labelKey)}
            active={activeView === v.id}
            onClick={() => setActiveView(v.id)}
          />
        ))}
    </div>
  )
}

function ViewBtn({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      className="h-7 px-2.5 rounded text-[11px] font-medium"
      style={{
        background: active ? 'var(--bg-active)' : 'transparent',
        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
        border: active ? '1px solid var(--border-default)' : '1px solid transparent',
      }}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
