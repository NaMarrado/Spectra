import { useRef, useEffect, useState, useCallback } from 'react'
import { useT } from '@spectra/i18n'
import { useMolecule3dData } from '../hooks/use-molecule-3d-data'

type RenderStyle = 'stick' | 'sphere' | 'line'

const STYLE_MAP: Record<RenderStyle, Record<string, unknown>> = {
  stick: { stick: {} },
  sphere: { sphere: { scale: 0.5 } },
  line: { line: {} },
}

function getBgColor(): string {
  return getComputedStyle(document.documentElement).getPropertyValue('--bg-base').trim() || '#141418'
}

interface MolViewer {
  addModel: (data: string, format: string) => unknown
  setStyle: (sel: Record<string, unknown>, style: Record<string, unknown>) => void
  zoomTo: () => void
  render: () => void
  removeAllModels: () => void
}

export function Molecule3dViewer() {
  const { t } = useT()
  const data = useMolecule3dData()
  const containerRef = useRef<HTMLDivElement>(null)
  const viewerRef = useRef<MolViewer | null>(null)
  const [renderStyle, setRenderStyle] = useState<RenderStyle>('stick')

  useEffect(() => {
    if (!containerRef.current || !data?.sdf) return

    let viewer: MolViewer | null = null

    const init = async () => {
      try {
        const mod = await import('3dmol') as Record<string, unknown>
        const $3Dmol = (mod.default || mod) as Record<string, Function>
        const el = containerRef.current!
        viewer = $3Dmol.createViewer(el, {
          backgroundColor: getBgColor(),
          antialias: true,
        }) as unknown as MolViewer
        if (viewer) {
          viewer.addModel(data.sdf!, 'sdf')
          viewer.setStyle({}, STYLE_MAP['stick'])
          viewer.zoomTo()
          viewer.render()
          viewerRef.current = viewer
        }
      } catch (err) {
        console.error('3Dmol.js init failed:', err)
      }
    }

    init()

    return () => {
      if (viewer) {
        try { viewer.removeAllModels() } catch {}
      }
      if (containerRef.current) containerRef.current.innerHTML = ''
      viewerRef.current = null
    }
  }, [data?.sdf])

  const handleStyleChange = useCallback((s: RenderStyle) => {
    setRenderStyle(s)
    const v = viewerRef.current
    if (v) {
      v.setStyle({}, STYLE_MAP[s])
      v.render()
    }
  }, [])

  if (!data) {
    return (
      <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  if (!data.hasData) {
    return (
      <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('viewers.molecule.no_3d_data')}</p>
      </div>
    )
  }

  const btns: { key: RenderStyle; labelKey: string }[] = [
    { key: 'stick', labelKey: 'viewers.3d.ball_stick' },
    { key: 'sphere', labelKey: 'viewers.3d.space_filling' },
    { key: 'line', labelKey: 'viewers.3d.wireframe' },
  ]

  return (
    <div className="flex-1 flex flex-col" style={{ background: 'var(--bg-base)' }}>
      <div className="flex gap-2 px-4 pt-3">
        {btns.map((b) => (
          <button
            key={b.key}
            onClick={() => handleStyleChange(b.key)}
            className="h-6 px-2 rounded text-[10px] font-medium"
            style={{
              background: renderStyle === b.key ? 'var(--bg-hover)' : 'transparent',
              color: renderStyle === b.key ? 'var(--text-primary)' : 'var(--text-muted)',
            }}
          >
            {t(b.labelKey)}
          </button>
        ))}
        <span className="ml-auto text-[10px] font-mono self-center" style={{ color: 'var(--text-muted)' }}>
          {data.formula}
        </span>
      </div>
      <div ref={containerRef} className="flex-1" />
    </div>
  )
}
