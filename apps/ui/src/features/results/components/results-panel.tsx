import { useState, useCallback } from 'react'
import { useSimulationStore } from '../../../stores/simulation-store'
import { useUIStore } from '../../../stores/ui-store'
import { useT } from '@spectra/i18n'

const WIDE_TABS = new Set(['spectrum', 'data_table'])
import { SpectrumChart } from '../charts/spectrum-chart'
import { DataTable } from '../charts/data-table'
import { SummaryTab } from '../tabs/summary-tab'
import { RunLogTab } from '../tabs/run-log-tab'
import { ExportTab } from '../tabs/export-tab'
import { RunHistoryPanel } from '../../run-history/components/run-history-panel'
import { LayerViewTab } from '../tabs/layer-view-tab'

const TABS = [
  { id: 'summary', key: 'results.tab.summary', universal: true },
  { id: 'spectrum', key: 'results.tab.spectrum', detect: 'spectrum' },
  { id: 'layers', key: 'results.tab.layers', detect: 'image' },
  { id: 'data_table', key: 'results.tab.data_table', universal: true },
  { id: 'run_log', key: 'results.tab.run_log', universal: true },
  { id: 'history', key: 'results.tab.history', universal: true },
  { id: 'export', key: 'results.tab.export', universal: true },
]

export function ResultsPanel() {
  const [activeTab, setActiveTab] = useState('summary')
  const { t } = useT()
  const domain = useSimulationStore((s) => s.domain)
  const toggleResults = useUIStore((s) => s.toggleResultsPanel)
  const setResultsWidth = useUIStore((s) => s.setResultsWidth)

  const handleTabChange = useCallback((tabId: string) => {
    setActiveTab(tabId)
    if (WIDE_TABS.has(tabId)) {
      const currentWidth = useUIStore.getState().resultsWidth
      if (currentWidth < 500) setResultsWidth(560)
    }
  }, [setResultsWidth])

  const results = useSimulationStore((s) => s.results)
  const visibleTabs = TABS.filter((tab) => {
    if (tab.universal) return true
    if (tab.detect && results && (results as Record<string, unknown>)[tab.detect]) return true
    return false
  })

  return (
    <div className="h-full flex flex-col select-none" style={{ background: 'var(--bg-deep)' }} onContextMenu={(e) => e.preventDefault()}>
      <div className="flex flex-col flex-shrink-0" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="flex items-center justify-between px-3 pt-2 pb-1">
          <h3 className="text-[10.5px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
            {t('results.title')}
          </h3>
          <button onClick={toggleResults} className="text-[9px] px-1" style={{ color: 'var(--text-muted)' }}>{'\u25B6'}</button>
        </div>
        <div className="flex flex-wrap px-1 pb-1 gap-0.5">
          {visibleTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className="px-2.5 py-1 rounded text-[10.5px]"
              style={{
                background: activeTab === tab.id ? 'var(--bg-hover)' : 'transparent',
                color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              {t(tab.key)}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        {activeTab === 'summary' && <SummaryTab />}
        {activeTab === 'spectrum' && <SpectrumChart />}
        {activeTab === 'layers' && <LayerViewTab />}
        {activeTab === 'data_table' && <DataTable />}
        {activeTab === 'run_log' && <RunLogTab />}
        {activeTab === 'history' && <RunHistoryPanel />}
        {activeTab === 'export' && <ExportTab />}
      </div>
    </div>
  )
}
