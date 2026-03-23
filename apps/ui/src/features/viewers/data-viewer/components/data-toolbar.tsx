import { useT } from '@spectra/i18n'
import { exportSpectrumCSV, downloadCSV } from '@spectra/run-recorder'
import { useSimulationStore } from '../../../../stores/simulation-store'

export function DataToolbar() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)

  const handleCSV = () => {
    const spectrum = results?.spectrum as { wavelength: number; absorption: number; reflection: number }[]
    if (!spectrum) return
    const csv = exportSpectrumCSV(spectrum)
    downloadCSV(csv, `spectra-data-${Date.now()}.csv`)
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

  return (
    <div
      className="flex items-center gap-2 px-4 h-[36px] flex-shrink-0"
      style={{ borderBottom: '1px solid var(--border-subtle)' }}
    >
      <div className="flex-1" />
      <button
        className="h-6 px-2 rounded text-[10px] font-medium"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        onClick={handleCSV}
      >
        {t('results.export.csv')}
      </button>
      <button
        className="h-6 px-2 rounded text-[10px] font-medium"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        onClick={handleJSON}
      >
        {t('results.export.json')}
      </button>
    </div>
  )
}
