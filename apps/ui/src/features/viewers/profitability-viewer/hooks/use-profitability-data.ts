import { useMemo } from 'react'
import { useSimulationStore } from '../../../../stores/simulation-store'

export interface ProfitabilityData {
  total_upfront: number
  yearly_revenue: number
  yearly_costs: number
  yearly_net_profit: number
  lifetime_profit: number
  roi_years: number
  lifespan_years: number
  profitable: boolean
  currency: string
  cost_breakdown?: { name: string; amount: number; frequency: string; yearly_cost: number }[]
}

export interface CashflowPoint {
  year: number
  cumulative: number
  revenue: number
  costs: number
}

export function useProfitabilityData() {
  const results = useSimulationStore((s) => s.results)

  return useMemo(() => {
    const profit = results?.profitability as ProfitabilityData | undefined
    if (!profit || !('lifetime_profit' in profit)) return null

    const cashflow: CashflowPoint[] = []
    let cumulative = -profit.total_upfront

    cashflow.push({ year: 0, cumulative, revenue: 0, costs: profit.total_upfront })

    for (let y = 1; y <= profit.lifespan_years; y++) {
      cumulative += profit.yearly_net_profit
      cashflow.push({
        year: y,
        cumulative: Math.round(cumulative),
        revenue: Math.round(profit.yearly_revenue),
        costs: Math.round(profit.yearly_costs),
      })
    }

    return { profit, cashflow }
  }, [results])
}
