import { useCallback } from 'react'
import { useT } from '@spectra/i18n'
import { useImageData } from '../../viewers/image-viewer/hooks/use-image-data'
import { SectionLabel, DetailRow, ExportBtn } from './detail-primitives'

export function ImageDetail() {
  const { t } = useT()
  const imageData = useImageData()

  const handleDownload = useCallback(() => {
    if (!imageData) return
    const a = document.createElement('a')
    a.href = imageData.src
    a.download = `spectra-image-${Date.now()}.png`
    a.click()
  }, [imageData])

  if (!imageData) return null

  const sizeKB = Math.round(imageData.base64.length * 0.75 / 1024)

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <SectionLabel text={t('viewer_detail.image_info')} />
        <DetailRow label={t('viewer_detail.format')} value={imageData.mime} />
        <DetailRow label={t('viewer_detail.size')} value={`${sizeKB} KB`} />
      </div>

      <div className="flex-shrink-0 p-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <ExportBtn label={t('viewer_detail.download_png')} onClick={handleDownload} />
      </div>
    </div>
  )
}
