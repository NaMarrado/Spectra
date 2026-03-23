import { useRef, useCallback } from 'react'
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch'
import type { ReactZoomPanPinchRef } from 'react-zoom-pan-pinch'
import { useT } from '@spectra/i18n'
import { useImageData } from '../hooks/use-image-data'

export function ImageViewer() {
  const { t } = useT()
  const imageData = useImageData()
  const transformRef = useRef<ReactZoomPanPinchRef>(null)

  if (!imageData) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.layer_view.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-hidden">
      <TransformWrapper
        ref={transformRef}
        initialScale={1}
        minScale={0.1}
        maxScale={10}
        centerOnInit
      >
        <TransformComponent
          wrapperStyle={{ width: '100%', height: '100%' }}
          contentStyle={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <img
            src={imageData.src}
            alt={t('common.simulation_result')}
            style={{ maxWidth: '90%', maxHeight: '90%' }}
            className="rounded"
          />
        </TransformComponent>
      </TransformWrapper>
    </div>
  )
}
