import { useSimulationStore } from '../../../stores/simulation-store'
import { exportSpectrumCSV, downloadCSV } from '@spectra/run-recorder'
import { useT } from '@spectra/i18n'

export function ExportTab() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)
  const spectrumData = results?.spectrum as { wavelength: number; absorption: number; reflection: number }[] | undefined

  const handleCSV = () => {
    if (!spectrumData) return
    const csv = exportSpectrumCSV(spectrumData)
    downloadCSV(csv, `spectra-results-${Date.now()}.csv`)
  }

  const handleJSON = () => {
    if (!results) return
    const json = JSON.stringify(results, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `spectra-results-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleClipboard = () => {
    if (!results) return
    navigator.clipboard.writeText(JSON.stringify(results, null, 2))
  }

  if (!results) {
    return <div className="flex-1 flex items-center justify-center"><p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p></div>
  }

  return (
    <div className="flex-1 p-3 flex flex-col gap-2">
      <ExportButton label={t('results.export.csv')} description={t('results.export.csv_desc')} onClick={handleCSV} disabled={!spectrumData} />
      <ExportButton label={t('results.export.json')} description={t('results.export.json_desc')} onClick={handleJSON} />
      <ExportButton label={t('results.export.clipboard')} description={t('results.export.clipboard_desc')} onClick={handleClipboard} />
    </div>
  )
}

function ExportButton({ label, description, onClick, disabled }: { label: string; description: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex flex-col items-start p-3 rounded-md text-left"
      style={{
        background: 'var(--bg-base)',
        border: '1px solid var(--border-default)',
        opacity: disabled ? 0.4 : 1,
      }}
    >
      <span className="text-[12px] font-medium" style={{ color: 'var(--text-primary)' }}>{label}</span>
      <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{description}</span>
    </button>
  )
}
