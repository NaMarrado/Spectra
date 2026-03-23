import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'

export function SummaryDetail() {
  const { t } = useT()
  const duration = useSimulationStore((s) => s.lastRunDuration)
  const domain = useSimulationStore((s) => s.domain)
  const nodeTimings = useSimulationStore((s) => s.nodeTimings)

  return (
    <div className="p-3 space-y-3">
      <SectionLabel text={t('viewer.detail.run_info')} />
      <DetailRow label={t('results.summary.duration')} value={duration ? `${(duration / 1000).toFixed(2)}s` : '-'} />
      <DetailRow label={t('viewer.detail.domain')} value={domain ?? '-'} />
      <DetailRow label={t('results.summary.nodes_executed')} value={String(nodeTimings.length)} />
    </div>
  )
}

function SectionLabel({ text }: { text: string }) {
  return <div className="text-[10px] font-semibold uppercase tracking-widest pt-2" style={{ color: 'var(--text-muted)' }}>{text}</div>
}
function DetailRow({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-[11px] font-mono"><span style={{ color: 'var(--text-muted)' }}>{label}</span><span style={{ color: 'var(--text-primary)' }}>{value}</span></div>
}
