import { create } from 'zustand'

interface ChartRange {
  xMin: number | null
  xMax: number | null
  yMin: number | null
  yMax: number | null
  step: number | null
}

interface ViewerState {
  activeView: string
  availableViews: string[]
  chartRange: ChartRange

  setActiveView: (view: string) => void
  setAvailableViews: (views: string[]) => void
  setChartRange: (range: Partial<ChartRange>) => void
  resetChartRange: () => void
  resetViews: () => void
}

const DEFAULT_RANGE: ChartRange = { xMin: null, xMax: null, yMin: null, yMax: null, step: null }

export const useViewerStore = create<ViewerState>((set) => ({
  activeView: 'canvas',
  availableViews: [],
  chartRange: { ...DEFAULT_RANGE },

  setActiveView: (view) => set({ activeView: view, chartRange: { ...DEFAULT_RANGE } }),
  setAvailableViews: (views) => set({ availableViews: views }),
  setChartRange: (range) => set((s) => ({ chartRange: { ...s.chartRange, ...range } })),
  resetChartRange: () => set({ chartRange: { ...DEFAULT_RANGE } }),
  resetViews: () => set({ activeView: 'canvas', availableViews: [], chartRange: { ...DEFAULT_RANGE } }),
}))
