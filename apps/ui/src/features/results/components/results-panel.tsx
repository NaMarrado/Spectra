import { useState } from 'react'
import { useUIStore } from '../../../stores/ui-store'
import { ResultsTabs } from './results-tabs'
import { ResultsEmpty } from './results-empty'
import { SpectrumChart } from '../charts/spectrum-chart'
import { DataTable } from '../charts/data-table'
import { RunHistoryPanel } from '../../run-history/components/run-history-panel'

export function ResultsPanel() {
  const [activeTab, setActiveTab] = useState('spectrum')
  const collapsed = useUIStore((s) => s.resultsPanelCollapsed)
  const toggleCollapse = useUIStore((s) => s.toggleResultsPanel)

  return (
    <div
      className="col-span-3 flex flex-col"
      style={{
        background: 'var(--bg-deep)',
        borderTop: '1px solid var(--border-default)',
        height: collapsed ? 32 : undefined,
        overflow: 'hidden',
      }}
    >
      <ResultsTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onCollapse={toggleCollapse}
        collapsed={collapsed}
      />
      {!collapsed && (
        <>
          {activeTab === 'spectrum' && <SpectrumChart />}
          {activeTab === 'data_table' && <DataTable />}
          {activeTab === 'efficiency' && <ResultsEmpty />}
          {activeTab === 'run_log' && <RunHistoryPanel />}
        </>
      )}
    </div>
  )
}
