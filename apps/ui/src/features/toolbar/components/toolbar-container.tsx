import { useThemeToggle } from '../../../hooks/use-theme'
import { useGraphStore } from '../../../stores/graph-store'
import { useUIStore } from '../../../stores/ui-store'
import { useProjectStore } from '../../../stores/project-store'
import { useSimulationStore } from '../../../stores/simulation-store'
import { useT, type Locale } from '@spectra/i18n'
import { buildExecutionPlan } from '@spectra/graph-engine'
import { getNodeType } from '@spectra/node-registry'
import { addRun } from '@spectra/run-recorder'
import { logger } from '@spectra/telemetry'

export function ToolbarContainer() {
  const { theme, toggle } = useThemeToggle()
  const { t, locale, setLocale } = useT()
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
  const addNodeTiming = useSimulationStore((s) => s.addNodeTiming)
  const setPerNodeOutputs = useSimulationStore((s) => s.setPerNodeOutputs)
  const setDomain = useSimulationStore((s) => s.setDomain)
  const setMetrics = useSimulationStore((s) => s.setMetrics)

  const handleRun = async () => {
    if (simStatus === 'running') return
    const { nodes, edges } = useGraphStore.getState()
    if (nodes.length === 0) return

    const plan = buildExecutionPlan(
      nodes.map((n) => ({ id: n.id, data: n.data as { typeId: string; paramValues?: Record<string, unknown> } })),
      edges.map((e) => ({ source: e.source, sourceHandle: e.sourceHandle ?? null, target: e.target, targetHandle: e.targetHandle ?? null })),
      getNodeType
    )

    const typeIds = nodes.map((n) => (n.data.typeId as string) ?? '')
    const hasOptics = typeIds.some((id) => id.startsWith('optics.'))
    const hasQuantum = typeIds.some((id) => id.startsWith('quantum.'))
    const hasChemistry = typeIds.some((id) => id.startsWith('chemistry.'))
    const domainCount = [hasOptics, hasQuantum, hasChemistry].filter(Boolean).length
    const domain = domainCount > 1 ? 'mixed' : hasOptics ? 'optics' : hasQuantum ? 'quantum' : hasChemistry ? 'chemistry' : null

    startRun()
    setDomain(domain)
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

        const stepStart = Date.now()
        const result = await window.spectra.simulation.runNode({
          handler: step.handler,
          params: step.params,
          inputs,
        }) as { type: string; payload?: { outputs?: Record<string, unknown>; message?: string } }
        const stepDuration = Date.now() - stepStart

        if (result.type === 'error') {
          addNodeTiming({ nodeId: step.nodeId, handler: step.handler, duration_ms: stepDuration, status: 'failed' })
          throw new Error(result.payload?.message ?? 'Unknown error')
        }

        addNodeTiming({ nodeId: step.nodeId, handler: step.handler, duration_ms: stepDuration, status: 'completed' })

        if (result.type === 'result' && result.payload?.outputs) {
          nodeOutputs[step.nodeId] = result.payload.outputs
        }
      }

      const allResults = Object.values(nodeOutputs).reduce((acc, o) => ({ ...acc, ...o }), {})
      const duration = Date.now() - startTime
      completeRun(allResults, duration)
      setPerNodeOutputs(nodeOutputs)
      logger.info('simulation', 'Run completed', { duration, nodeCount: nodes.length })

      const metrics: Record<string, number | string> = {}
      const spectrum = allResults.spectrum as { wavelength: number; absorption: number; reflection: number }[] | undefined
      if (spectrum && spectrum.length > 0) {
        const avg = spectrum.reduce((s, d) => s + d.absorption, 0) / spectrum.length
        const peak = spectrum.reduce((max, d) => d.absorption > max.absorption ? d : max, spectrum[0])
        metrics.avg_absorption = Math.round(avg * 10) / 10
        metrics.peak_absorption = peak.absorption
        metrics.peak_wavelength = peak.wavelength
        metrics.vs_silicon = Math.round((avg / 7.4) * 10) / 10

        const uv = spectrum.filter((d) => d.wavelength >= 300 && d.wavelength < 400)
        const vis = spectrum.filter((d) => d.wavelength >= 400 && d.wavelength < 700)
        const nir = spectrum.filter((d) => d.wavelength >= 700 && d.wavelength < 1400)
        const ir = spectrum.filter((d) => d.wavelength >= 1400)
        const bandAvg = (arr: typeof spectrum) => arr.length > 0 ? Math.round(arr.reduce((s, d) => s + d.absorption, 0) / arr.length * 10) / 10 : 0
        metrics.uv_absorption = bandAvg(uv)
        metrics.vis_absorption = bandAvg(vis)
        metrics.nir_absorption = bandAvg(nir)
        metrics.ir_absorption = bandAvg(ir)
      }

      const efficiency = allResults.transport_efficiency as { value: number; sink_population: number } | undefined
      if (efficiency) {
        metrics.transport_efficiency = efficiency.value
        metrics.sink_population = efficiency.sink_population
      }

      const thermo = allResults.thermodynamics as { delta_G_kJ: number; K_equilibrium: number } | undefined
      if (thermo) {
        metrics.delta_G = thermo.delta_G_kJ
        metrics.K_eq = thermo.K_equilibrium
      }

      setMetrics(metrics)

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
      className="flex items-center px-3 gap-1 h-[42px] flex-shrink-0 select-none"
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
          background: simStatus === 'running' ? 'var(--error)' : 'var(--text-primary)',
          color: simStatus === 'running' ? '#fff' : 'var(--bg-abyss)',
        }}
        onClick={simStatus === 'running' ? () => {
          failRun('Cancelled by user')
          window.location.reload()
        } : handleRun}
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
        onClick={() => setLocale(locale === 'en' ? 'cs' : 'en')}
        className="h-7 px-2 rounded text-[11px] font-semibold uppercase"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        title="Switch language"
      >
        {locale}
      </button>

      <button
        onClick={toggle}
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs"
        style={{ background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
        title={theme === 'dark' ? t('toolbar.theme_switch_dark') : t('toolbar.theme_switch_light')}
      >
        {theme === 'dark' ? '\u263D' : '\u2600'}
      </button>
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
