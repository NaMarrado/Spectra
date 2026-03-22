import { create } from 'zustand'

type SimulationStatus = 'idle' | 'running' | 'completed' | 'failed'

interface SimulationState {
  status: SimulationStatus
  progress: number
  lastRunDuration: number | null
  error: string | null
  results: Record<string, unknown> | null

  startRun: () => void
  updateProgress: (progress: number) => void
  completeRun: (results: Record<string, unknown>, duration: number) => void
  failRun: (error: string) => void
  reset: () => void
}

export const useSimulationStore = create<SimulationState>((set) => ({
  status: 'idle',
  progress: 0,
  lastRunDuration: null,
  error: null,
  results: null,

  startRun: () => set({ status: 'running', progress: 0, error: null }),

  updateProgress: (progress) => set({ progress }),

  completeRun: (results, duration) => set({
    status: 'completed',
    progress: 100,
    results,
    lastRunDuration: duration,
  }),

  failRun: (error) => set({ status: 'failed', error }),

  reset: () => set({ status: 'idle', progress: 0, error: null, results: null }),
}))
