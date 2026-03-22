import { useState, useEffect } from 'react'
import { useT } from '@spectra/i18n'
import { useGraphStore } from '../../../stores/graph-store'
import { useUIStore } from '../../../stores/ui-store'
import { useSimulationStore } from '../../../stores/simulation-store'

export function StatusBarContainer() {
  const { t } = useT()
  const nodeCount = useGraphStore((s) => s.nodes.length)
  const edgeCount = useGraphStore((s) => s.edges.length)
  const zoom = useUIStore((s) => s.zoom)
  const simStatus = useSimulationStore((s) => s.status)
  const lastRunDuration = useSimulationStore((s) => s.lastRunDuration)

  const [pythonConnected, setPythonConnected] = useState(false)

  useEffect(() => {
    const checkStatus = async () => {
      const connected = await window.spectra?.simulation?.status() ?? false
      setPythonConnected(connected)
    }
    checkStatus()
    const interval = setInterval(checkStatus, 3000)
    const cleanup = window.spectra?.simulation?.onPythonReady?.(() => setPythonConnected(true))
    return () => { clearInterval(interval); cleanup?.() }
  }, [])

  return (
    <div
      className="col-span-3 flex items-center px-2.5 text-[11px] gap-1"
      style={{ background: 'var(--bg-abyss)', borderTop: '1px solid var(--border-default)', color: 'var(--text-muted)' }}
    >
      <StatusItem>
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: pythonConnected ? 'var(--success)' : 'var(--text-muted)' }}
        />
        {pythonConnected ? t('status.python_ready') : t('status.python_not_connected')}
      </StatusItem>
      {simStatus === 'running' && (
        <StatusItem>
          <span style={{ color: 'var(--warning)' }}>{t('status.running')}</span>
        </StatusItem>
      )}
      {lastRunDuration !== null && (
        <StatusItem>
          <span className="font-mono text-[10.5px]">{(lastRunDuration / 1000).toFixed(2)}s</span>
        </StatusItem>
      )}
      <StatusItem>{t('status.nodes')}: <span className="font-mono text-[10.5px]">{nodeCount}</span></StatusItem>
      <StatusItem>Edges: <span className="font-mono text-[10.5px]">{edgeCount}</span></StatusItem>
      <div className="flex-1" />
      <StatusItem>{t('status.zoom')}: <span className="font-mono text-[10.5px]">{Math.round(zoom * 100)}%</span></StatusItem>
    </div>
  )
}

function StatusItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5 px-2" style={{ borderRight: '1px solid var(--border-subtle)' }}>
      {children}
    </div>
  )
}
