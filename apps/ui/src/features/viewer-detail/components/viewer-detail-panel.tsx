import { useViewerStore } from '../../../stores/viewer-store'
import { useT } from '@spectra/i18n'
import { SpectrumDetail } from './spectrum-detail'
import { ImageDetail } from './image-detail'
import { ElectricalDetail } from './electrical-detail'
import { ProfitabilityDetail } from './profitability-detail'
import { SummaryDetail } from './summary-detail'
import { DataDetail } from './data-detail'
import { DynamicsDetail } from './dynamics-detail'
import { WignerDetail } from './wigner-detail'
import { QFunctionDetail } from './q-function-detail'
import { CorrelationDetail } from './correlation-detail'
import { PowerSpectrumDetail } from './power-spectrum-detail'
import { MatrixDetail } from './matrix-detail'
import { FFTDetail } from './fft-detail'
import { HistogramDetail } from './histogram-detail'
import { FloquetDetail } from './floquet-detail'
import { FitDetail } from './fit-detail'
import { QuantumStateDetail } from './quantum-state-detail'

const DETAILS: Record<string, React.ComponentType> = {
  spectrum: SpectrumDetail,
  layers: ImageDetail,
  electrical: ElectricalDetail,
  profitability: ProfitabilityDetail,
  summary: SummaryDetail,
  data: DataDetail,
  dynamics: DynamicsDetail,
  wigner: WignerDetail,
  'q-function': QFunctionDetail,
  correlation: CorrelationDetail,
  'power-spectrum': PowerSpectrumDetail,
  matrix: MatrixDetail,
  fft: FFTDetail,
  histogram: HistogramDetail,
  floquet: FloquetDetail,
  fit: FitDetail,
  'quantum-state': QuantumStateDetail,
}

interface ViewerDetailPanelProps {
  onCollapse?: () => void
}

export function ViewerDetailPanel({ onCollapse }: ViewerDetailPanelProps) {
  const { t } = useT()
  const activeView = useViewerStore((s) => s.activeView)
  const Detail = DETAILS[activeView]

  return (
    <div className="h-full flex flex-col select-none" style={{ background: 'var(--bg-deep)' }}>
      <div className="flex items-center justify-between px-3 pt-2 pb-1" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <h3 className="text-[10.5px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          {t('viewer_detail.settings')}
        </h3>
        {onCollapse && (
          <button onClick={onCollapse} className="text-[9px] px-1" style={{ color: 'var(--text-muted)' }}>{'\u25B6'}</button>
        )}
      </div>
      <div className="flex-1 overflow-y-auto">
        {Detail ? <Detail /> : null}
      </div>
    </div>
  )
}
