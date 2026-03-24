import { useT } from '@spectra/i18n'
import { useQuantumStateData } from '../../viewers/quantum-state-viewer/hooks/use-quantum-state-data'
import { SectionLabel, DetailRow, ExportFooter, AxisRangeControls } from './detail-primitives'

export function QuantumStateDetail() {
  const { t } = useT()
  const quantumData = useQuantumStateData()

  if (!quantumData) return null

  const shapeStr = quantumData.shape.join(' × ')
  const dimsStr = quantumData.dims.map((d) => `[${d.join(', ')}]`).join(', ')

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <AxisRangeControls precisionLabel={t('viewer_detail.increment_idx')} />
        <SectionLabel text={t('viewer_detail.quantum_state')} />
        <DetailRow label={t('viewer_detail.type')} value={quantumData.type} />
        <DetailRow label={t('viewer_detail.shape')} value={shapeStr} />

        <SectionLabel text={t('viewer_detail.dimensions')} />
        <div className="text-[11px] font-mono" style={{ color: 'var(--text-primary)' }}>{dimsStr}</div>
      </div>

      <ExportFooter dataKey="quantum_state" />
    </div>
  )
}
