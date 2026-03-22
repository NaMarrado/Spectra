def handle_custom_costs(params, inputs, request_id):
    cost_data = inputs.get('cost', {})
    yearly_savings = float(cost_data.get('yearly_savings', 0))
    currency = cost_data.get('currency', 'CZK')

    manufacturing_cost = float(params.get('manufacturing_cost', 0))
    installation_cost = float(params.get('installation_cost', 0))
    yearly_maintenance = float(params.get('yearly_maintenance', 0))
    panel_lifespan_years = float(params.get('lifespan_years', 25))
    custom_cost_1_name = params.get('custom_1_name', '')
    custom_cost_1_value = float(params.get('custom_1_value', 0))
    custom_cost_2_name = params.get('custom_2_name', '')
    custom_cost_2_value = float(params.get('custom_2_value', 0))

    total_upfront = manufacturing_cost + installation_cost + custom_cost_1_value + custom_cost_2_value
    yearly_net = yearly_savings - yearly_maintenance
    lifetime_revenue = yearly_net * panel_lifespan_years
    lifetime_profit = lifetime_revenue - total_upfront
    roi_years = total_upfront / yearly_net if yearly_net > 0 else float('inf')
    profitable = lifetime_profit > 0

    cost_breakdown = []
    if manufacturing_cost > 0:
        cost_breakdown.append({'name': 'Manufacturing', 'value': manufacturing_cost})
    if installation_cost > 0:
        cost_breakdown.append({'name': 'Installation', 'value': installation_cost})
    if custom_cost_1_name and custom_cost_1_value > 0:
        cost_breakdown.append({'name': custom_cost_1_name, 'value': custom_cost_1_value})
    if custom_cost_2_name and custom_cost_2_value > 0:
        cost_breakdown.append({'name': custom_cost_2_name, 'value': custom_cost_2_value})
    if yearly_maintenance > 0:
        cost_breakdown.append({'name': f'Maintenance ({panel_lifespan_years:.0f}y)', 'value': yearly_maintenance * panel_lifespan_years})

    return {
        'profitability': {
            'total_upfront': round(total_upfront, 0),
            'yearly_savings': round(yearly_savings, 0),
            'yearly_maintenance': round(yearly_maintenance, 0),
            'yearly_net_profit': round(yearly_net, 0),
            'lifetime_revenue': round(lifetime_revenue, 0),
            'lifetime_profit': round(lifetime_profit, 0),
            'roi_years': round(roi_years, 1),
            'lifespan_years': panel_lifespan_years,
            'profitable': profitable,
            'currency': currency,
            'cost_breakdown': cost_breakdown,
        }
    }
