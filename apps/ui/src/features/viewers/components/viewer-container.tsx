import { useViewerStore } from '../../../stores/viewer-store'
import { SpectrumViewer } from '../spectrum-viewer/components/spectrum-viewer'
import { ImageViewer } from '../image-viewer/components/image-viewer'
import { SummaryViewer } from '../summary-viewer/components/summary-viewer'
import { ElectricalViewer } from '../electrical-viewer/components/electrical-viewer'
import { ProfitabilityViewer } from '../profitability-viewer/components/profitability-viewer'
import { DataViewer } from '../data-viewer/components/data-viewer'
import { DynamicsViewer } from '../dynamics-viewer/components/dynamics-viewer'
import { QuantumStateViewer } from '../quantum-state-viewer/components/quantum-state-viewer'
import { WignerViewer } from '../wigner-viewer/components/wigner-viewer'
import { QFunctionViewer } from '../q-function-viewer/components/q-function-viewer'
import { CorrelationViewer } from '../correlation-viewer/components/correlation-viewer'
import { PowerSpectrumViewer } from '../power-spectrum-viewer/components/power-spectrum-viewer'
import { MatrixViewer } from '../matrix-viewer/components/matrix-viewer'
import { FFTViewer } from '../fft-viewer/components/fft-viewer'
import { HistogramViewer } from '../histogram-viewer/components/histogram-viewer'
import { FloquetViewer } from '../floquet-viewer/components/floquet-viewer'
import { FitViewer } from '../fit-viewer/components/fit-viewer'

const VIEWERS: Record<string, React.ComponentType> = {
  spectrum: SpectrumViewer,
  layers: ImageViewer,
  summary: SummaryViewer,
  electrical: ElectricalViewer,
  profitability: ProfitabilityViewer,
  data: DataViewer,
  dynamics: DynamicsViewer,
  'quantum-state': QuantumStateViewer,
  wigner: WignerViewer,
  'q-function': QFunctionViewer,
  correlation: CorrelationViewer,
  'power-spectrum': PowerSpectrumViewer,
  matrix: MatrixViewer,
  fft: FFTViewer,
  histogram: HistogramViewer,
  floquet: FloquetViewer,
  fit: FitViewer,
}

export function ViewerContainer() {
  const activeView = useViewerStore((s) => s.activeView)
  const Viewer = VIEWERS[activeView]

  if (!Viewer) return null

  return (
    <div className="h-full w-full flex flex-col viewer-no-focus" style={{ background: 'var(--bg-base)' }}>
      <Viewer />
    </div>
  )
}
