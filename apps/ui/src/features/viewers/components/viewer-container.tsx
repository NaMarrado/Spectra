import { useViewerStore } from '../../../stores/viewer-store'
import { SpectrumViewer } from '../spectrum-viewer/components/spectrum-viewer'
import { ImageViewer } from '../image-viewer/components/image-viewer'
import { SummaryViewer } from '../summary-viewer/components/summary-viewer'
import { ElectricalViewer } from '../electrical-viewer/components/electrical-viewer'
import { ProfitabilityViewer } from '../profitability-viewer/components/profitability-viewer'
import { DataViewer } from '../data-viewer/components/data-viewer'

const VIEWERS: Record<string, React.ComponentType> = {
  spectrum: SpectrumViewer,
  layers: ImageViewer,
  summary: SummaryViewer,
  electrical: ElectricalViewer,
  profitability: ProfitabilityViewer,
  data: DataViewer,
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
