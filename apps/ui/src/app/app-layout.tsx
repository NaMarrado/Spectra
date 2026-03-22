import { ToolbarContainer } from '../features/toolbar/components/toolbar-container'
import { PaletteContainer } from '../features/node-palette/components/palette-container'
import { CanvasContainer } from '../features/canvas/components/canvas-container'
import { PropertiesPanel } from '../features/properties/components/properties-panel'
import { ResultsPanel } from '../features/results/components/results-panel'
import { StatusBarContainer } from '../features/status-bar/components/status-bar-container'
import { useKeyboardShortcuts } from '../hooks/use-keyboard'

export function AppLayout() {
  useKeyboardShortcuts()

  return (
    <div className="h-screen w-screen grid grid-rows-[42px_1fr_192px_26px] grid-cols-[232px_1fr_272px]">
      <ToolbarContainer />
      <PaletteContainer />
      <CanvasContainer />
      <PropertiesPanel />
      <ResultsPanel />
      <StatusBarContainer />
    </div>
  )
}
