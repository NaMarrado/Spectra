interface SpectraAPI {
  platform: string
  file: {
    save: (filePath: string, data: string) => Promise<string>
    saveAs: (data: string) => Promise<string | null>
    open: () => Promise<{ path: string; data: string } | null>
  }
  simulation: {
    runNode: (payload: { handler: string; params: Record<string, unknown>; inputs: Record<string, unknown> }) => Promise<unknown>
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

export {}
