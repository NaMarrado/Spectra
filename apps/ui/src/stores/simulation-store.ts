import { create } from 'zustand'

type SimulationStatus = 'idle' | 'running' | 'completed' | 'failed'
type SimulationDomain = 'optics' | 'quantum' | 'chemistry' | 'mixed' | null

export interface NodeTiming {
  nodeId: string
  handler: string
  duration_ms: number
  status: 'completed' | 'failed'
}

interface SimulationState {
  status: SimulationStatus
  progress: number
  lastRunDuration: number | null
  error: string | null
  results: Record<string, unknown> | null
  domain: SimulationDomain
  nodeTimings: NodeTiming[]
  perNodeOutputs: Record<string, Record<string, unknown>>
  metrics: Record<string, number | string>

  startRun: () => void
  updateProgress: (progress: number) => void
  completeRun: (results: Record<string, unknown>, duration: number) => void
  failRun: (error: string) => void
  setDomain: (domain: SimulationDomain) => void
  addNodeTiming: (timing: NodeTiming) => void
  setPerNodeOutputs: (outputs: Record<string, Record<string, unknown>>) => void
  setMetrics: (metrics: Record<string, number | string>) => void
  reset: () => void
}

export const useSimulationStore = create<SimulationState>((set, get) => ({
  status: 'idle',
  progress: 0,
  lastRunDuration: null,
  error: null,
  results: null,
  domain: null,
  nodeTimings: [],
  perNodeOutputs: {},
  metrics: {},

  startRun: () => set({ status: 'running', progress: 0, error: null, nodeTimings: [], perNodeOutputs: {}, metrics: {} }),

  updateProgress: (progress) => set({ progress }),

  completeRun: (results, duration) => set({
    status: 'completed',
    progress: 100,
    results,
    lastRunDuration: duration,
  }),

  failRun: (error) => set({ status: 'failed', error }),

  setDomain: (domain) => set({ domain }),

  addNodeTiming: (timing) => set({ nodeTimings: [...get().nodeTimings, timing] }),

  setPerNodeOutputs: (outputs) => set({ perNodeOutputs: outputs }),

  setMetrics: (metrics) => set({ metrics }),

  reset: () => set({ status: 'idle', progress: 0, error: null, results: null, domain: null, nodeTimings: [], perNodeOutputs: {}, metrics: {} }),
}))
