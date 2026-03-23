def handle_revenue_stream(params, inputs, request_id):
    raw = inputs.get('value', 0)
    if isinstance(raw, dict):
        value = float(raw.get('power_W_m2', raw.get('value', 0)))
    else:
        value = float(raw)

    unit_price = float(params.get('unit_price', 0))
    hours_per_day = float(params.get('hours_per_day', 24))
    quantity = float(params.get('quantity', 1))
    unit_label = params.get('unit_label', 'units')
    currency = params.get('currency', 'CZK')

    daily_output = value * quantity * hours_per_day / 1000
    daily_revenue = daily_output * unit_price
    monthly_revenue = daily_revenue * 30
    yearly_revenue = daily_revenue * 365

    return {
        'revenue': {
            'daily_output': round(daily_output, 4),
            'daily_revenue': round(daily_revenue, 2),
            'monthly_revenue': round(monthly_revenue, 1),
            'yearly_revenue': round(yearly_revenue, 0),
            'unit_label': unit_label,
            'unit_price': unit_price,
            'currency': currency,
            'hours_per_day': hours_per_day,
        }
    }
