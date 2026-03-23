import { create } from 'zustand'

interface UIState {
  zoom: number
  paletteCollapsed: boolean
  resultsPanelCollapsed: boolean
  viewerLeftCollapsed: boolean
  viewerRightCollapsed: boolean
  resultsWidth: number

  setZoom: (zoom: number) => void
  togglePalette: () => void
  toggleResultsPanel: () => void
  toggleViewerLeft: () => void
  toggleViewerRight: () => void
  setResultsWidth: (width: number) => void
}

export const useUIStore = create<UIState>((set) => ({
  zoom: 1,
  paletteCollapsed: false,
  resultsPanelCollapsed: false,
  viewerLeftCollapsed: false,
  viewerRightCollapsed: false,
  resultsWidth: 340,

  setZoom: (zoom) => set({ zoom }),
  togglePalette: () => set((s) => ({ paletteCollapsed: !s.paletteCollapsed })),
  toggleResultsPanel: () => set((s) => ({ resultsPanelCollapsed: !s.resultsPanelCollapsed })),
  toggleViewerLeft: () => set((s) => ({ viewerLeftCollapsed: !s.viewerLeftCollapsed })),
  toggleViewerRight: () => set((s) => ({ viewerRightCollapsed: !s.viewerRightCollapsed })),
  setResultsWidth: (width) => set({ resultsWidth: Math.max(280, Math.min(800, width)) }),
}))
