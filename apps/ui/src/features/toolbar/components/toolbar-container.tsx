import { useThemeToggle } from '../../../hooks/use-theme'
import { useGraphStore } from '../../../stores/graph-store'
import { useUIStore } from '../../../stores/ui-store'
import { useProjectStore } from '../../../stores/project-store'
import { useSimulationStore } from '../../../stores/simulation-store'
import { useT } from '@spectra/i18n'
import { buildExecutionPlan } from '@spectra/graph-engine'
import { getNodeType } from '@spectra/node-registry'
import { addRun } from '@spectra/run-recorder'
import { logger } from '@spectra/telemetry'

export function ToolbarContainer() {
  const { theme, toggle } = useThemeToggle()
  const { t } = useT()
  const zoom = useUIStore((s) => s.zoom)
  const canUndo = useGraphStore((s) => s.canUndo)
  const canRedo = useGraphStore((s) => s.canRedo)
  const undo = useGraphStore((s) => s.undo)
  const redo = useGraphStore((s) => s.redo)
  const save = useProjectStore((s) => s.save)
  const fileName = useProjectStore((s) => s.fileName)
  const isDirty = useProjectStore((s) => s.isDirty)
  const simStatus = useSimulationStore((s) => s.status)
  const startRun = useSimulationStore((s) => s.startRun)
  const completeRun = useSimulationStore((s) => s.completeRun)
  const failRun = useSimulationStore((s) => s.failRun)

  const handleRun = async () => {
    if (simStatus === 'running') return
    const { nodes, edges } = useGraphStore.getState()
    if (nodes.length === 0) return

    const plan = buildExecutionPlan(
      nodes.map((n) => ({ id: n.id, data: n.data as { typeId: string; paramValues?: Record<string, unknown> } })),
      edges.map((e) => ({ source: e.source, sourceHandle: e.sourceHandle ?? null, target: e.target, targetHandle: e.targetHandle ?? null })),
      getNodeType
    )

    startRun()
    const startTime = Date.now()
    const nodeOutputs: Record<string, Record<string, unknown>> = {}

    try {
      for (const step of plan.steps) {
        const inputs: Record<string, unknown> = {}
        for (const mapping of step.inputMappings) {
          inputs[mapping.portName] = nodeOutputs[mapping.sourceNodeId]?.[mapping.sourcePortName]
        }

        if (!window.spectra?.simulation) {
          throw new Error('Python not connected')
        }

        const result = await window.spectra.simulation.runNode({
          handler: step.handler,
          params: step.params,
          inputs,
        }) as { type: string; payload?: { outputs?: Record<string, unknown>; message?: string } }

        if (result.type === 'error') {
          throw new Error(result.payload?.message ?? 'Unknown error')
        }

        if (result.type === 'result' && result.payload?.outputs) {
          nodeOutputs[step.nodeId] = result.payload.outputs
        }
      }

      const allResults = Object.values(nodeOutputs).reduce((acc, o) => ({ ...acc, ...o }), {})
      const duration = Date.now() - startTime
      completeRun(allResults, duration)
      logger.info('simulation', 'Run completed', { duration, nodeCount: nodes.length })

      const paramSnapshot: Record<string, Record<string, unknown>> = {}
      nodes.forEach((n) => { paramSnapshot[n.id] = (n.data.paramValues as Record<string, unknown>) ?? {} })

      addRun({
        id: `run-${Date.now()}`,
        timestamp: new Date().toISOString(),
        duration,
        status: 'completed',
        nodeCount: nodes.length,
        edgeCount: edges.length,
        params: paramSnapshot,
        results: allResults,
        error: null,
      })
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : 'Unknown error'
      failRun(errMsg)
      logger.error('simulation', 'Run failed', { error: errMsg })

      addRun({
        id: `run-${Date.now()}`,
        timestamp: new Date().toISOString(),
        duration: Date.now() - startTime,
        status: 'failed',
        nodeCount: nodes.length,
        edgeCount: edges.length,
        params: {},
        results: null,
        error: errMsg,
      })
    }
  }

  return (
    <div
      className="col-span-3 flex items-center px-3 gap-1"
      style={{ background: 'var(--bg-deep)', borderBottom: '1px solid var(--border-default)' }}
    >
      <div className="flex items-center gap-2 mr-4 pr-4" style={{ borderRight: '1px solid var(--border-subtle)' }}>
        <span className="font-semibold text-sm tracking-wider uppercase" style={{ color: 'var(--text-primary)' }}>
          {t('toolbar.brand')}
        </span>
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
          — {fileName}{isDirty ? ' *' : ''}
        </span>
      </div>

      <button
        className="flex items-center gap-1.5 px-3 h-7 rounded text-xs font-semibold"
        style={{
          background: simStatus === 'running' ? 'var(--warning)' : 'var(--text-primary)',
          color: 'var(--bg-abyss)',
        }}
        onClick={handleRun}
        disabled={simStatus === 'running'}
      >
        {simStatus === 'running' ? t('common.stop') : t('common.run')}
      </button>

      <div className="flex items-center gap-0.5 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <ToolbarBtn title={t('common.undo')} disabled={!canUndo} onClick={undo}>{t('common.undo')}</ToolbarBtn>
        <ToolbarBtn title={t('common.redo')} disabled={!canRedo} onClick={redo}>{t('common.redo')}</ToolbarBtn>
      </div>

      <div className="flex items-center gap-0.5 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <ToolbarBtn title={t('common.save')} onClick={save}>{t('common.save')}</ToolbarBtn>
      </div>

      <div className="flex-1" />

      <button
        onClick={toggle}
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        title={theme === 'dark' ? t('toolbar.theme_switch_dark') : t('toolbar.theme_switch_light')}
      >
        {theme === 'dark' ? '\u263D' : '\u2600'}
      </button>

      <div className="flex items-center gap-1 ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{Math.round(zoom * 100)}%</span>
      </div>
    </div>
  )
}

function ToolbarBtn({ title, children, disabled, onClick }: { title: string; children: React.ReactNode; disabled?: boolean; onClick?: () => void }) {
  return (
    <button
      className="h-7 px-2 rounded text-xs"
      style={{ color: disabled ? 'var(--text-muted)' : 'var(--text-secondary)', opacity: disabled ? 0.4 : 1 }}
      title={title}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
