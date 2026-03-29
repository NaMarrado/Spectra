import { useCallback } from 'react'
import { useGraphStore } from '../../../stores/graph-store'
import { useSimulationStore } from '../../../stores/simulation-store'
import { useT } from '@spectra/i18n'
import { buildExecutionPlan } from '@spectra/graph-engine'
import { getNodeType } from '@spectra/node-registry'
import { addRun } from '@spectra/run-recorder'
import { logger } from '@spectra/telemetry'

export function useRunHandler() {
  const { t, locale } = useT()
  const simStatus = useSimulationStore((s) => s.status)
  const startRun = useSimulationStore((s) => s.startRun)
  const completeRun = useSimulationStore((s) => s.completeRun)
  const failRun = useSimulationStore((s) => s.failRun)
  const addNodeTiming = useSimulationStore((s) => s.addNodeTiming)
  const setPerNodeOutputs = useSimulationStore((s) => s.setPerNodeOutputs)
  const setNodeLogs = useSimulationStore((s) => s.setNodeLogs)
  const setNodeInputs = useSimulationStore((s) => s.setNodeInputs)
  const setDomain = useSimulationStore((s) => s.setDomain)
  const setMetrics = useSimulationStore((s) => s.setMetrics)

  const handleRun = useCallback(async () => {
    if (simStatus === 'running') return
    const { nodes, edges } = useGraphStore.getState()
    if (nodes.length === 0) return

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark'
    const plan = buildExecutionPlan(
      nodes.map((n) => {
        const data = n.data as { typeId: string; paramValues?: Record<string, unknown> }
        if (data.typeId === 'optics.layer-visualizer') {
          return { id: n.id, data: { ...data, paramValues: { ...data.paramValues, theme: currentTheme, locale } } }
        }
        return { id: n.id, data }
      }),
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

    try {
      if (!window.spectra?.simulation) throw new Error('Python not connected')

      const data = await window.spectra.simulation.runGraph({ steps: plan.steps })
      if (data.error) throw new Error(data.error)

      const allResults: Record<string, unknown> = data.results ?? {}
      const nodeOutputs = data.nodeOutputs ?? {}
      const timings = data.nodeTimings as { nodeId: string; handler: string; duration_ms: number; status: 'completed' | 'failed' }[] ?? []
      const duration = Date.now() - startTime

      completeRun(allResults, duration)
      setPerNodeOutputs(nodeOutputs)
      setNodeLogs(data.nodeLogs ?? {})
      setNodeInputs(data.nodeInputs ?? {})
      for (const ti of timings) { addNodeTiming(ti) }
      logger.info('simulation', 'Run completed', { duration, nodeCount: nodes.length })

      setMetrics(extractMetrics(allResults))

      const paramSnapshot: Record<string, Record<string, unknown>> = {}
      nodes.forEach((n) => { paramSnapshot[n.id] = (n.data.paramValues as Record<string, unknown>) ?? {} })

      addRun({ id: `run-${Date.now()}`, timestamp: new Date().toISOString(), duration, status: 'completed', nodeCount: nodes.length, edgeCount: edges.length, params: paramSnapshot, results: allResults, error: null })
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : 'Unknown error'
      failRun(errMsg)
      logger.error('simulation', 'Run failed', { error: errMsg })
      addRun({ id: `run-${Date.now()}`, timestamp: new Date().toISOString(), duration: Date.now() - startTime, status: 'failed', nodeCount: nodes.length, edgeCount: edges.length, params: {}, results: null, error: errMsg })
    }
  }, [simStatus, locale, startRun, completeRun, failRun, addNodeTiming, setPerNodeOutputs, setNodeLogs, setNodeInputs, setDomain, setMetrics])

  const handleCancel = useCallback(() => {
    failRun(t('common.cancelled'))
    window.location.reload()
  }, [failRun, t])

  return { handleRun, handleCancel, simStatus }
}

function extractMetrics(allResults: Record<string, unknown>): Record<string, number | string> {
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
  if (efficiency) { metrics.transport_efficiency = efficiency.value; metrics.sink_population = efficiency.sink_population }
  const thermo = allResults.thermodynamics as { delta_G_kJ: number; K_equilibrium: number } | undefined
  if (thermo) { metrics.delta_G = thermo.delta_G_kJ; metrics.K_eq = thermo.K_equilibrium }
  return metrics
}
