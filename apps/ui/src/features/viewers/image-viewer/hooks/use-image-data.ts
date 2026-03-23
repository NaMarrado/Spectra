import { useMemo } from 'react'
import { useSimulationStore } from '../../../../stores/simulation-store'

export interface ImageData {
  base64: string
  mime: string
  src: string
}

export function useImageData(): ImageData | null {
  const results = useSimulationStore((s) => s.results)

  return useMemo(() => {
    const image = results?.image as { base64?: string; mime?: string } | undefined
    if (!image?.base64) return null

    const mime = image.mime ?? 'image/png'
    return {
      base64: image.base64,
      mime,
      src: `data:${mime};base64,${image.base64}`,
    }
  }, [results])
}
