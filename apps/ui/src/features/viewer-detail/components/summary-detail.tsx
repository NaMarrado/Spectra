import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'
import { SectionLabel, DetailRow } from './detail-primitives'

export function SummaryDetail() {
  const { t } = useT()
  const duration = useSimulationStore((s) => s.lastRunDuration)
  const domain = useSimulationStore((s) => s.domain)
  const nodeTimings = useSimulationStore((s) => s.nodeTimings)

  return (
    <div className="p-3 space-y-3">
      <SectionLabel text={t('viewer_detail.run_info')} />
      <DetailRow label={t('results.summary.duration')} value={duration ? `${(duration / 1000).toFixed(2)}s` : '-'} />
      <DetailRow label={t('viewer_detail.domain')} value={domain ?? '-'} />
      <DetailRow label={t('results.summary.nodes_executed')} value={String(nodeTimings.length)} />
    </div>
  )
}
