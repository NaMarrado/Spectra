import { ResultsTab } from './results-tab'
import { useT } from '@spectra/i18n'

interface ResultsTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
  onCollapse: () => void
  collapsed: boolean
}

const TABS = [
  { id: 'spectrum', key: 'results.tab.spectrum' },
  { id: 'data_table', key: 'results.tab.data_table' },
  { id: 'efficiency', key: 'results.tab.efficiency' },
  { id: 'run_log', key: 'results.tab.run_log' },
]

export function ResultsTabs({ activeTab, onTabChange, onCollapse, collapsed }: ResultsTabsProps) {
  const { t } = useT()

  return (
    <div className="flex items-center h-8 px-3 flex-shrink-0" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
      {TABS.map((tab) => (
        <ResultsTab
          key={tab.id}
          label={t(tab.key)}
          active={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
        />
      ))}
      <div className="flex-1" />
      <button
        onClick={onCollapse}
        className="w-6 h-6 flex items-center justify-center rounded text-[10px]"
        style={{ color: 'var(--text-muted)' }}
        title={t('results.collapse')}
      >
        {collapsed ? '\u25B2' : '\u25BC'}
      </button>
    </div>
  )
}
