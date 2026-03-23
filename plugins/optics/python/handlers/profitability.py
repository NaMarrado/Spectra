def handle_profitability(params, inputs, request_id):
    lifespan = float(params.get('lifespan_years', 25))

    total_upfront = 0
    yearly_costs = 0
    yearly_revenue = 0
    currency = 'CZK'
    cost_breakdown = []
    revenue_sources = []

    for key, value in inputs.items():
        if value is None:
            continue

        if isinstance(value, dict):
            # Revenue stream
            if 'yearly_revenue' in value:
                yearly_revenue += float(value['yearly_revenue'])
                currency = value.get('currency', currency)
                revenue_sources.append({
                    'name': value.get('unit_label', 'Revenue'),
                    'yearly': float(value['yearly_revenue']),
                })

            # Cost item
            if 'upfront' in value and 'yearly_cost' in value:
                total_upfront += float(value.get('upfront', 0))
                yearly_costs += float(value.get('yearly_cost', 0))
                cost_breakdown.append({
                    'name': value.get('name', 'Cost'),
                    'amount': float(value.get('amount', 0)),
                    'frequency': value.get('frequency', 'one-time'),
                })

    yearly_net = yearly_revenue - yearly_costs
    lifetime_profit = yearly_net * lifespan - total_upfront
    roi_years = total_upfront / yearly_net if yearly_net > 0 else -1

    return {
        'profitability': {
            'total_upfront': round(total_upfront, 0),
            'yearly_revenue': round(yearly_revenue, 0),
            'yearly_costs': round(yearly_costs, 0),
            'yearly_net_profit': round(yearly_net, 0),
            'lifetime_profit': round(lifetime_profit, 0),
            'roi_years': round(roi_years, 1),
            'lifespan_years': lifespan,
            'profitable': lifetime_profit > 0,
            'currency': currency,
            'cost_breakdown': cost_breakdown,
            'revenue_sources': revenue_sources,
        }
    }
