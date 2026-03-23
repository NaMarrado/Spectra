import { useT } from '@spectra/i18n'

interface SpectrumToolbarProps {
  showAbsorption: boolean
  showReflection: boolean
  onToggleAbsorption: () => void
  onToggleReflection: () => void
  onExportCSV: () => void
}

export function SpectrumToolbar({
  showAbsorption,
  showReflection,
  onToggleAbsorption,
  onToggleReflection,
  onExportCSV,
}: SpectrumToolbarProps) {
  const { t } = useT()

  return (
    <div
      className="flex items-center gap-2 px-4 h-[36px] flex-shrink-0"
      style={{ borderBottom: '1px solid var(--border-subtle)' }}
    >
      <ToggleBtn
        label={t('results.chart.absorption')}
        active={showAbsorption}
        color="var(--node-solver)"
        onClick={onToggleAbsorption}
      />
      <ToggleBtn
        label={t('results.chart.reflection')}
        active={showReflection}
        color="var(--node-material)"
        onClick={onToggleReflection}
      />
      <div className="flex-1" />
      <button
        className="h-6 px-2 rounded text-[10px] font-medium"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        onClick={onExportCSV}
      >
        {t('results.export.csv')}
      </button>
    </div>
  )
}

function ToggleBtn({ label, active, color, onClick }: { label: string; active: boolean; color: string; onClick: () => void }) {
  return (
    <button
      className="flex items-center gap-1.5 h-6 px-2 rounded text-[10px] font-medium"
      style={{
        background: active ? 'var(--bg-hover)' : 'transparent',
        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
        opacity: active ? 1 : 0.5,
      }}
      onClick={onClick}
    >
      <span className="w-2 h-2 rounded-full" style={{ background: color }} />
      {label}
    </button>
  )
}
