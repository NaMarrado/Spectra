import { useCallback } from 'react'
import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'
import { exportSpectrumCSV, downloadCSV } from '@spectra/run-recorder'

export function DataDetail() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)
  const spectrum = results?.spectrum as unknown[] | undefined

  const handleCSV = useCallback(() => {
    const data = results?.spectrum as { wavelength: number; absorption: number; reflection: number }[]
    if (!data) return
    const csv = exportSpectrumCSV(data)
    downloadCSV(csv, `spectra-data-${Date.now()}.csv`)
  }, [results])

  const handleJSON = useCallback(() => {
    if (!results) return
    const json = JSON.stringify(results, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `spectra-results-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [results])

  const handleClipboard = useCallback(() => {
    if (!results) return
    navigator.clipboard.writeText(JSON.stringify(results, null, 2))
  }, [results])

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <SectionLabel text={t('viewer.detail.table_info')} />
        <DetailRow label={t('viewer.detail.rows')} value={String(spectrum?.length ?? 0)} />
        <DetailRow label={t('viewer.detail.columns')} value="3" />
      </div>

      <div className="flex-shrink-0 p-3 space-y-1.5" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <ExportBtn label={t('results.export.csv')} onClick={handleCSV} />
        <ExportBtn label={t('results.export.json')} onClick={handleJSON} />
        <ExportBtn label={t('results.export.clipboard')} onClick={handleClipboard} />
      </div>
    </div>
  )
}

function SectionLabel({ text }: { text: string }) {
  return <div className="text-[10px] font-semibold uppercase tracking-widest pt-2" style={{ color: 'var(--text-muted)' }}>{text}</div>
}
function DetailRow({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-[11px] font-mono"><span style={{ color: 'var(--text-muted)' }}>{label}</span><span style={{ color: 'var(--text-primary)' }}>{value}</span></div>
}
function ExportBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return <button className="w-full text-left h-7 px-2 rounded text-[11px]" style={{ background: 'var(--bg-base)', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }} onClick={onClick}>{label}</button>
}
