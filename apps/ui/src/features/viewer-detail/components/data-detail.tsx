import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'
import { SectionLabel, DetailRow, ExportFooter } from './detail-primitives'

export function DataDetail() {
  const { t } = useT()
  const results = useSimulationStore((s) => s.results)
  const spectrum = results?.spectrum as unknown[] | undefined

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <SectionLabel text={t('viewer_detail.table_info')} />
        <DetailRow label={t('viewer_detail.rows')} value={String(spectrum?.length ?? 0)} />
        <DetailRow label={t('viewer_detail.columns')} value="3" />
      </div>
      <ExportFooter />
    </div>
  )
}
