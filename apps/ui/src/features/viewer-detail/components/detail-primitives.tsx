import { useCallback } from 'react'
import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'

export function SectionLabel({ text }: { text: string }) {
  return <div className="text-[10px] font-semibold uppercase tracking-widest pt-2" style={{ color: 'var(--text-muted)' }}>{text}</div>
}

export function DetailRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between text-[11px] font-mono">
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ color: highlight ? 'var(--node-source)' : 'var(--text-primary)' }}>{value}</span>
    </div>
  )
}

export function ExportBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      className="w-full text-left h-7 px-2 rounded text-[11px]"
      style={{ background: 'var(--bg-base)', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export function useExportHandlers(dataKey?: string) {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)

  const data = dataKey && results ? (results as Record<string, unknown>)[dataKey] : results

  const handleJSON = useCallback(() => {
    if (!data) return
    const json = JSON.stringify(data, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `spectra-${dataKey || 'results'}-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [data, dataKey])

  const handleClipboard = useCallback(() => {
    if (!data) return
    navigator.clipboard.writeText(JSON.stringify(data, null, 2))
  }, [data])

  const handleCSV = useCallback(() => {
    if (!data) return
    let csv = ''
    if (Array.isArray(data)) {
      const keys = Object.keys(data[0] || {})
      csv = keys.join(',') + '\n' + data.map((row: Record<string, unknown>) => keys.map((k) => row[k]).join(',')).join('\n')
    } else if (typeof data === 'object') {
      csv = Object.entries(data as Record<string, unknown>).map(([k, v]) => `${k},${JSON.stringify(v)}`).join('\n')
    }
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `spectra-${dataKey || 'results'}-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }, [data, dataKey])

  return { handleJSON, handleClipboard, handleCSV, t }
}

export function ExportFooter({ dataKey }: { dataKey?: string }) {
  const { handleJSON, handleClipboard, handleCSV, t } = useExportHandlers(dataKey)
  return (
    <div className="flex-shrink-0 p-3 space-y-1.5" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <ExportBtn label={t('results.export.csv')} onClick={handleCSV} />
      <ExportBtn label={t('results.export.json')} onClick={handleJSON} />
      <ExportBtn label={t('results.export.clipboard')} onClick={handleClipboard} />
    </div>
  )
}
