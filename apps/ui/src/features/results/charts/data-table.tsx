import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'
import { ResultsEmpty } from '../components/results-empty'

export function DataTable() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)
  const spectrumData = results?.spectrum as { wavelength: number; absorption: number; reflection: number }[] | undefined

  if (!spectrumData || spectrumData.length === 0) {
    return <ResultsEmpty />
  }

  return (
    <div className="flex-1 overflow-auto">
      <table className="w-full text-[11px] border-collapse">
        <thead>
          <tr>
            <th className="sticky top-0 px-3 py-1.5 text-left font-medium uppercase tracking-wider text-[10px]"
                style={{ background: 'var(--bg-raised)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border-default)' }}>
              {t('results.table.wavelength')}
            </th>
            <th className="sticky top-0 px-3 py-1.5 text-left font-medium uppercase tracking-wider text-[10px]"
                style={{ background: 'var(--bg-raised)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border-default)' }}>
              {t('results.table.absorption')}
            </th>
            <th className="sticky top-0 px-3 py-1.5 text-left font-medium uppercase tracking-wider text-[10px]"
                style={{ background: 'var(--bg-raised)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border-default)' }}>
              {t('results.table.reflection')}
            </th>
          </tr>
        </thead>
        <tbody>
          {spectrumData.map((row, i) => (
            <tr key={i}>
              <td className="px-3 py-1 font-mono" style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>{row.wavelength}</td>
              <td className="px-3 py-1 font-mono" style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>{row.absorption.toFixed(2)}</td>
              <td className="px-3 py-1 font-mono" style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>{row.reflection.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
