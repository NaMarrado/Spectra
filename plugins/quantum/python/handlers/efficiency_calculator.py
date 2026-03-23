def handle_efficiency_calculator(params, inputs, request_id):
    energy_data = inputs.get('energy_output', {})
    efficiency = energy_data.get('efficiency_pct', 0)

    return {
        'efficiency': {
            'value': efficiency,
        },
    }
