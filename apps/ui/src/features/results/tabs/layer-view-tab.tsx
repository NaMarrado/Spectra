import { useSimulationStore } from '../../../stores/simulation-store'
import { useT } from '@spectra/i18n'

export function LayerViewTab() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)
  const image = results?.image as { base64?: string; mime?: string } | undefined

  if (!image?.base64) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          {t('results.layer_view.empty')}
        </p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-auto p-2 flex items-center justify-center">
      <img
        src={`data:${image.mime ?? 'image/png'};base64,${image.base64}`}
        alt={t('common.layer_stack')}
        className="max-w-full max-h-full rounded"
      />
    </div>
  )
}
