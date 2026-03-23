import { useT } from '@spectra/i18n'

interface ImageToolbarProps {
  onZoomIn: () => void
  onZoomOut: () => void
  onReset: () => void
  onDownload: () => void
}

export function ImageToolbar({ onZoomIn, onZoomOut, onReset, onDownload }: ImageToolbarProps) {
  const { t } = useT()

  return (
    <div
      className="flex items-center gap-1 px-4 h-[36px] flex-shrink-0"
      style={{ borderBottom: '1px solid var(--border-subtle)' }}
    >
      <ToolBtn label="+" onClick={onZoomIn} />
      <ToolBtn label="-" onClick={onZoomOut} />
      <ToolBtn label="1:1" onClick={onReset} />
      <div className="flex-1" />
      <button
        className="h-6 px-2 rounded text-[10px] font-medium"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        onClick={onDownload}
      >
        {t('viewer_detail.export')}
      </button>
    </div>
  )
}

function ToolBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      className="w-7 h-6 rounded text-[11px] font-mono font-semibold"
      style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
