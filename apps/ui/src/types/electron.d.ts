interface GraphAPIData {
  nodes: { id: string; typeId: string; x: number; y: number; params?: Record<string, unknown> }[]
  edges: { source: string; sourcePort: string; target: string; targetPort: string }[]
}

interface SpectraAPI {
  platform: string
  workspace: {
    onCreate: (cb: (name: string) => void) => () => void
    onSwitch: (cb: (index: number) => void) => () => void
  }
  graph: {
    load: (data: GraphAPIData) => Promise<boolean>
    onLoad: (cb: (data: GraphAPIData) => void) => () => void
  }
  file: {
    save: (filePath: string, data: string) => Promise<string>
    saveAs: (data: string) => Promise<string | null>
    open: () => Promise<{ path: string; data: string } | null>
  }
  simulation: {
    runNode: (payload: { handler: string; params: Record<string, unknown>; inputs: Record<string, unknown> }) => Promise<unknown>
    runGraph: (data: { steps: unknown[] }) => Promise<{ results?: Record<string, unknown>; nodeOutputs?: Record<string, unknown>; nodeLogs?: Record<string, unknown[]>; nodeInputs?: Record<string, Record<string, unknown>>; error?: string }>
    ping: () => Promise<boolean>
    status: () => Promise<boolean>
    onProgress: (cb: (data: unknown) => void) => () => void
    onPythonReady: (cb: () => void) => () => void
  }
}

declare global {
  interface Window {
    spectra?: SpectraAPI
  }
}

declare module '3dmol/build/3Dmol-min.js' {
  const $3Dmol: Record<string, unknown>
  export default $3Dmol
}

export {}
