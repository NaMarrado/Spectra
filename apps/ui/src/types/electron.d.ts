interface SpectraAPI {
  platform: string
  file: {
    save: (filePath: string, data: string) => Promise<string>
    saveAs: (data: string) => Promise<string | null>
    open: () => Promise<{ path: string; data: string } | null>
  }
}

declare global {
  interface Window {
    spectra?: SpectraAPI
  }
}

export {}
