import { lazy, Suspense } from 'react'
import { useViewerStore } from '../../../stores/viewer-store'

const VIEWERS: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  spectrum: lazy(() => import('../spectrum-viewer/components/spectrum-viewer').then((m) => ({ default: m.SpectrumViewer }))),
  layers: lazy(() => import('../image-viewer/components/image-viewer').then((m) => ({ default: m.ImageViewer }))),
  summary: lazy(() => import('../summary-viewer/components/summary-viewer').then((m) => ({ default: m.SummaryViewer }))),
  electrical: lazy(() => import('../electrical-viewer/components/electrical-viewer').then((m) => ({ default: m.ElectricalViewer }))),
  profitability: lazy(() => import('../profitability-viewer/components/profitability-viewer').then((m) => ({ default: m.ProfitabilityViewer }))),
  data: lazy(() => import('../data-viewer/components/data-viewer').then((m) => ({ default: m.DataViewer }))),
  dynamics: lazy(() => import('../dynamics-viewer/components/dynamics-viewer').then((m) => ({ default: m.DynamicsViewer }))),
  'quantum-state': lazy(() => import('../quantum-state-viewer/components/quantum-state-viewer').then((m) => ({ default: m.QuantumStateViewer }))),
  wigner: lazy(() => import('../wigner-viewer/components/wigner-viewer').then((m) => ({ default: m.WignerViewer }))),
  'q-function': lazy(() => import('../q-function-viewer/components/q-function-viewer').then((m) => ({ default: m.QFunctionViewer }))),
  correlation: lazy(() => import('../correlation-viewer/components/correlation-viewer').then((m) => ({ default: m.CorrelationViewer }))),
  'power-spectrum': lazy(() => import('../power-spectrum-viewer/components/power-spectrum-viewer').then((m) => ({ default: m.PowerSpectrumViewer }))),
  matrix: lazy(() => import('../matrix-viewer/components/matrix-viewer').then((m) => ({ default: m.MatrixViewer }))),
  fft: lazy(() => import('../fft-viewer/components/fft-viewer').then((m) => ({ default: m.FFTViewer }))),
  histogram: lazy(() => import('../histogram-viewer/components/histogram-viewer').then((m) => ({ default: m.HistogramViewer }))),
  floquet: lazy(() => import('../floquet-viewer/components/floquet-viewer').then((m) => ({ default: m.FloquetViewer }))),
  fit: lazy(() => import('../fit-viewer/components/fit-viewer').then((m) => ({ default: m.FitViewer }))),
  kinetics: lazy(() => import('../kinetics-viewer/components/kinetics-viewer').then((m) => ({ default: m.KineticsViewer }))),
  thermodynamics: lazy(() => import('../thermodynamics-viewer/components/thermodynamics-viewer').then((m) => ({ default: m.ThermodynamicsViewer }))),
  molecule: lazy(() => import('../molecule-viewer/components/molecule-viewer').then((m) => ({ default: m.MoleculeViewer }))),
  reaction: lazy(() => import('../reaction-viewer/components/reaction-viewer').then((m) => ({ default: m.ReactionViewer }))),
  molecule_3d: lazy(() => import('../molecule-3d-viewer/components/molecule-3d-viewer').then((m) => ({ default: m.Molecule3dViewer }))),
  terminal: lazy(() => import('../terminal-viewer/components/terminal-viewer').then((m) => ({ default: m.TerminalViewer }))),
}

export function ViewerContainer() {
  const activeView = useViewerStore((s) => s.activeView)
  const Viewer = VIEWERS[activeView]

  if (!Viewer) return null

  return (
    <div className="h-full w-full flex flex-col viewer-no-focus" style={{ background: 'var(--bg-base)' }}>
      <Suspense fallback={null}>
        <Viewer />
      </Suspense>
    </div>
  )
}
