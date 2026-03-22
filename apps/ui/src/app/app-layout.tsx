import { ToolbarContainer } from '../features/toolbar/components/toolbar-container'
import { PaletteContainer } from '../features/node-palette/components/palette-container'
import { CanvasContainer } from '../features/canvas/components/canvas-container'
import { ResultsPanel } from '../features/results/components/results-panel'
import { StatusBarContainer } from '../features/status-bar/components/status-bar-container'
import { PropertiesPopup } from '../features/properties/components/properties-popup'
import { useKeyboardShortcuts } from '../hooks/use-keyboard'
import { useGraphAPI } from '../hooks/use-graph-api'
import { useUIStore } from '../stores/ui-store'

export function AppLayout() {
  useKeyboardShortcuts()
  useGraphAPI()
  const paletteCollapsed = useUIStore((s) => s.paletteCollapsed)
  const resultsCollapsed = useUIStore((s) => s.resultsPanelCollapsed)
  const togglePalette = useUIStore((s) => s.togglePalette)
  const toggleResults = useUIStore((s) => s.toggleResultsPanel)

  return (
    <div className="h-screen w-screen flex flex-col">
      <ToolbarContainer />

      <div className="flex-1 flex overflow-hidden">
        {paletteCollapsed ? (
          <button
            onClick={togglePalette}
            className="flex-shrink-0 w-6 flex items-center justify-center text-[10px]"
            style={{ background: 'var(--bg-deep)', color: 'var(--text-muted)', borderRight: '1px solid var(--border-default)' }}
            title="Show palette"
          >
            {'\u25B6'}
          </button>
        ) : (
          <div className="w-[232px] flex-shrink-0" style={{ borderRight: '1px solid var(--border-default)' }}>
            <PaletteContainer />
          </div>
        )}

        <div className="flex-1 relative overflow-hidden">
          <CanvasContainer />
          <PropertiesPopup />
        </div>

        {resultsCollapsed ? (
          <button
            onClick={toggleResults}
            className="flex-shrink-0 w-6 flex items-center justify-center text-[10px]"
            style={{ background: 'var(--bg-deep)', color: 'var(--text-muted)', borderLeft: '1px solid var(--border-default)' }}
            title="Show results"
          >
            {'\u25C0'}
          </button>
        ) : (
          <div className="w-[340px] flex-shrink-0" style={{ borderLeft: '1px solid var(--border-default)' }}>
            <ResultsPanel />
          </div>
        )}
      </div>

      <StatusBarContainer />
    </div>
  )
}
