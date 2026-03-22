import { useT } from '@spectra/i18n'

export function StatusBarContainer() {
  const { t } = useT()

  return (
    <div
      className="col-span-3 flex items-center px-2.5 text-[11px] gap-1"
      style={{ background: 'var(--bg-abyss)', borderTop: '1px solid var(--border-default)', color: 'var(--text-muted)' }}
    >
      <StatusItem>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--text-muted)' }} />
        {t('status.python_not_connected')}
      </StatusItem>
      <StatusItem>{t('status.nodes')}: <span className="font-mono text-[10.5px]">0</span></StatusItem>
      <div className="flex-1" />
      <StatusItem>{t('status.zoom')}: <span className="font-mono text-[10.5px]">100%</span></StatusItem>
    </div>
  )
}

function StatusItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5 px-2" style={{ borderRight: '1px solid var(--border-subtle)' }}>
      {children}
    </div>
  )
}
