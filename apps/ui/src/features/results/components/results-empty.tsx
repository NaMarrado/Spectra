import { useT } from '@spectra/i18n'

export function ResultsEmpty() {
  const { t } = useT()

  return (
    <div className="flex-1 flex items-center justify-center">
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
        {t('results.empty')}
      </p>
    </div>
  )
}
