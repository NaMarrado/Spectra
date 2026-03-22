import { create } from 'zustand'

interface UIState {
  zoom: number
  paletteCollapsed: boolean
  resultsPanelCollapsed: boolean

  setZoom: (zoom: number) => void
  togglePalette: () => void
  toggleResultsPanel: () => void
}

export const useUIStore = create<UIState>((set) => ({
  zoom: 1,
  paletteCollapsed: false,
  resultsPanelCollapsed: false,

  setZoom: (zoom) => set({ zoom }),
  togglePalette: () => set((s) => ({ paletteCollapsed: !s.paletteCollapsed })),
  toggleResultsPanel: () => set((s) => ({ resultsPanelCollapsed: !s.resultsPanelCollapsed })),
}))
