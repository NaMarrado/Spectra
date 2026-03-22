import { create } from 'zustand'

interface UIState {
  zoom: number
  setZoom: (zoom: number) => void
}

export const useUIStore = create<UIState>((set) => ({
  zoom: 1,
  setZoom: (zoom) => set({ zoom }),
}))
