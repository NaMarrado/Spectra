import { useSimulationStore } from '../../../../stores/simulation-store'

export function useSummaryMetrics() {
  const results = useSimulationStore((s) => s.results)
  const metrics = useSimulationStore((s) => s.metrics)
  const domain = useSimulationStore((s) => s.domain)
  const duration = useSimulationStore((s) => s.lastRunDuration)
  const nodeTimings = useSimulationStore((s) => s.nodeTimings)

  const electrical = results?.electrical as {
    efficiency_pct: number; power_W_m2: number; Jsc_mA_cm2: number
    Voc_V: number; FF: number; power_2m2_panel_W: number
  } | undefined

  const cost = results?.cost as {
    yearly_revenue: number; monthly_revenue: number; daily_revenue: number
    currency: string; unit_label: string
  } | undefined

  const profit = results?.profitability as {
    total_upfront: number; yearly_revenue: number; yearly_costs: number
    yearly_net_profit: number; lifetime_profit: number; roi_years: number
    lifespan_years: number; profitable: boolean; currency: string
  } | undefined

  return { results, metrics, domain, duration, nodeTimings, electrical, cost, profit }
}
