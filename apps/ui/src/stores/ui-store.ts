import { create } from 'zustand'

interface UIState {
  zoom: number
  paletteCollapsed: boolean
  resultsPanelCollapsed: boolean
  resultsWidth: number

  setZoom: (zoom: number) => void
  togglePalette: () => void
  toggleResultsPanel: () => void
  setResultsWidth: (width: number) => void
}

export const useUIStore = create<UIState>((set) => ({
  zoom: 1,
  paletteCollapsed: false,
  resultsPanelCollapsed: false,
  resultsWidth: 340,

  setZoom: (zoom) => set({ zoom }),
  togglePalette: () => set((s) => ({ paletteCollapsed: !s.paletteCollapsed })),
  toggleResultsPanel: () => set((s) => ({ resultsPanelCollapsed: !s.resultsPanelCollapsed })),
  setResultsWidth: (width) => set({ resultsWidth: Math.max(280, Math.min(800, width)) }),
}))
