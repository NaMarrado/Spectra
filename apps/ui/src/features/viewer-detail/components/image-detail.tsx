import { useCallback } from 'react'
import { useT } from '@spectra/i18n'
import { useImageData } from '../../viewers/image-viewer/hooks/use-image-data'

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
        <SectionLabel text={t('viewer.detail.image_info')} />
        <DetailRow label={t('viewer.detail.format')} value={imageData.mime} />
        <DetailRow label={t('viewer.detail.size')} value={`${sizeKB} KB`} />
      </div>

      <div className="flex-shrink-0 p-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <button className="w-full text-left h-7 px-2 rounded text-[11px]" style={{ background: 'var(--bg-base)', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }} onClick={handleDownload}>
          {t('viewer.detail.download_png')}
        </button>
      </div>
    </div>
  )
}

function SectionLabel({ text }: { text: string }) {
  return <div className="text-[10px] font-semibold uppercase tracking-widest pt-2" style={{ color: 'var(--text-muted)' }}>{text}</div>
}
function DetailRow({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-[11px] font-mono"><span style={{ color: 'var(--text-muted)' }}>{label}</span><span style={{ color: 'var(--text-primary)' }}>{value}</span></div>
}
