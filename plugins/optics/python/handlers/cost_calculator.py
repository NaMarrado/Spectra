PRESETS = {
    'CZ': {'name': 'Czech Republic', 'currency': 'CZK', 'electricity_kWh': 6.2, 'sun_hours': 4.0},
    'DE': {'name': 'Germany', 'currency': 'EUR', 'electricity_kWh': 0.35, 'sun_hours': 3.5},
    'US': {'name': 'United States', 'currency': 'USD', 'electricity_kWh': 0.16, 'sun_hours': 5.0},
    'UK': {'name': 'United Kingdom', 'currency': 'GBP', 'electricity_kWh': 0.28, 'sun_hours': 3.0},
    'AU': {'name': 'Australia', 'currency': 'AUD', 'electricity_kWh': 0.30, 'sun_hours': 6.0},
    'custom': {'name': 'Custom', 'currency': 'USD', 'electricity_kWh': 0.20, 'sun_hours': 4.5},
}


def handle_cost_calculator(params, inputs, request_id):
    # Generic input — takes any numeric value with a unit
    # For solar: electrical.power_W_m2
    # For anything else: just pass a number
    electrical = inputs.get('electrical', {})
    value = float(inputs.get('value', electrical.get('power_W_m2', 0)))
    value_unit = inputs.get('value_unit', 'W/m2')

    preset_id = params.get('region', 'CZ')
    preset = PRESETS.get(preset_id, PRESETS['custom'])

    area = float(params.get('area', 2.0))
    hours_per_day = float(params.get('hours_per_day', preset['sun_hours']))
    price_per_kwh = float(params.get('price_per_kWh', preset['electricity_kWh']))
    currency = params.get('currency', preset['currency'])

    # Calculate
    total_power_w = value * area
    daily_kwh = total_power_w * hours_per_day / 1000
    monthly_kwh = daily_kwh * 30
    yearly_kwh = daily_kwh * 365

    daily_savings = daily_kwh * price_per_kwh
    monthly_savings = monthly_kwh * price_per_kwh
    yearly_savings = yearly_kwh * price_per_kwh

    # ROI estimate (typical panel cost ~15000 CZK / ~500 EUR per m2)
    panel_cost_per_m2 = {'CZK': 15000, 'EUR': 500, 'USD': 550, 'GBP': 450, 'AUD': 700}.get(currency, 500)
    total_cost = panel_cost_per_m2 * area
    roi_years = total_cost / yearly_savings if yearly_savings > 0 else float('inf')

    return {
        'cost': {
            'total_power_W': round(total_power_w, 1),
            'daily_kWh': round(daily_kwh, 2),
            'monthly_kWh': round(monthly_kwh, 1),
            'yearly_kWh': round(yearly_kwh, 1),
            'daily_savings': round(daily_savings, 2),
            'monthly_savings': round(monthly_savings, 1),
            'yearly_savings': round(yearly_savings, 0),
            'currency': currency,
            'price_per_kWh': price_per_kwh,
            'area_m2': area,
            'hours_per_day': hours_per_day,
            'region': preset['name'],
            'estimated_panel_cost': round(total_cost, 0),
            'roi_years': round(roi_years, 1),
        }
    }
