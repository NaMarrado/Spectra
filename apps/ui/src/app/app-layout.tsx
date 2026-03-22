import { useCallback, useRef } from 'react'
import { ToolbarContainer } from '../features/toolbar/components/toolbar-container'
import { PaletteContainer } from '../features/node-palette/components/palette-container'
import { CanvasContainer } from '../features/canvas/components/canvas-container'
import { ResultsPanel } from '../features/results/components/results-panel'
import { StatusBarContainer } from '../features/status-bar/components/status-bar-container'
import { PropertiesPopup } from '../features/properties/components/properties-popup'
import { useKeyboardShortcuts } from '../hooks/use-keyboard'
import { useGraphAPI } from '../hooks/use-graph-api'
import { useAutosave } from '../hooks/use-autosave'
import { TabBar } from '../features/workspace/components/tab-bar'
import { useUIStore } from '../stores/ui-store'

export function AppLayout() {
  useKeyboardShortcuts()
  useGraphAPI()
  useAutosave()
  const paletteCollapsed = useUIStore((s) => s.paletteCollapsed)
  const resultsCollapsed = useUIStore((s) => s.resultsPanelCollapsed)
  const resultsWidth = useUIStore((s) => s.resultsWidth)
  const togglePalette = useUIStore((s) => s.togglePalette)
  const toggleResults = useUIStore((s) => s.toggleResultsPanel)
  const setResultsWidth = useUIStore((s) => s.setResultsWidth)

  const dragging = useRef(false)

  const onResizeStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    dragging.current = true
    const startX = e.clientX
    const startWidth = useUIStore.getState().resultsWidth

    const onMove = (ev: MouseEvent) => {
      if (!dragging.current) return
      setResultsWidth(startWidth + (startX - ev.clientX))
    }

    const onUp = () => {
      dragging.current = false
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }, [setResultsWidth])

  return (
    <div className="h-screen w-screen flex flex-col">
      <TabBar />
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
          <>
            <div
              onMouseDown={onResizeStart}
              className="flex-shrink-0 w-[4px] cursor-col-resize hover:bg-[var(--bg-active)]"
              style={{ background: 'var(--border-default)' }}
            />
            <div className="flex-shrink-0 h-full" style={{ width: resultsWidth }}>
              <ResultsPanel />
            </div>
          </>
        )}
      </div>

      <StatusBarContainer />
    </div>
  )
}
