import { ToolbarContainer } from '../features/toolbar/components/toolbar-container'
import { PaletteContainer } from '../features/node-palette/components/palette-container'
import { CanvasContainer } from '../features/canvas/components/canvas-container'
import { PropertiesPanel } from '../features/properties/components/properties-panel'
import { ResultsPanel } from '../features/results/components/results-panel'
import { StatusBarContainer } from '../features/status-bar/components/status-bar-container'
import { useKeyboardShortcuts } from '../hooks/use-keyboard'
import { useGraphAPI } from '../hooks/use-graph-api'
import { useUIStore } from '../stores/ui-store'

export function AppLayout() {
  useKeyboardShortcuts()
  useGraphAPI()
  const collapsed = useUIStore((s) => s.resultsPanelCollapsed)
  const resultsHeight = collapsed ? '32px' : '192px'

  return (
    <div
      className="h-screen w-screen grid grid-cols-[232px_1fr_272px]"
      style={{ gridTemplateRows: `42px 1fr ${resultsHeight} 26px` }}
    >
      <ToolbarContainer />
      <PaletteContainer />
      <CanvasContainer />
      <PropertiesPanel />
      <ResultsPanel />
      <StatusBarContainer />
    </div>
  )
}
