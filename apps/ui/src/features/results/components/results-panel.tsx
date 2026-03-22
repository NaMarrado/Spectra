import { useT } from '@spectra/i18n'

export function ResultsPanel() {
  const { t } = useT()

  return (
    <div
      className="col-span-3 flex flex-col"
      style={{ background: 'var(--bg-deep)', borderTop: '1px solid var(--border-default)' }}
    >
      <div className="flex items-center h-8 px-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <Tab label={t('results.tab.spectrum')} active />
        <Tab label={t('results.tab.data_table')} />
        <Tab label={t('results.tab.efficiency')} />
        <Tab label={t('results.tab.run_log')} />
      </div>
      <div className="flex-1 flex items-center justify-center">
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          {t('results.empty')}
        </p>
      </div>
    </div>
  )
}

function Tab({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <div
      className="h-full flex items-center px-3.5 text-[11.5px] cursor-pointer"
      style={{
        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
        borderBottom: active ? '2px solid var(--text-primary)' : '2px solid transparent',
      }}
    >
      {label}
    </div>
  )
}
