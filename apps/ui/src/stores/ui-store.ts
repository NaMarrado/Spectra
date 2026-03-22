import { create } from 'zustand'

interface UIState {
  zoom: number
  resultsPanelCollapsed: boolean

  setZoom: (zoom: number) => void
  toggleResultsPanel: () => void
}

export const useUIStore = create<UIState>((set) => ({
  zoom: 1,
  resultsPanelCollapsed: false,

  setZoom: (zoom) => set({ zoom }),
  toggleResultsPanel: () => set((s) => ({ resultsPanelCollapsed: !s.resultsPanelCollapsed })),
}))
