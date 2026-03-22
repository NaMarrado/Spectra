def handle_efficiency_calculator(params, inputs, request_id):
    energy_data = inputs.get('energy_output', {})
    efficiency = energy_data.get('efficiency_pct', 0)
    populations = energy_data.get('populations', [])

    return {
        'spectrum': [
            {'wavelength': p['time'] * 1000, 'absorption': p.get('site_0', 0) * 100, 'reflection': p.get(f'site_{energy_data.get("sites", 7) - 1}', 0) * 100}
            for p in populations[::max(1, len(populations) // 50)]
        ],
        'efficiency': {
            'value': efficiency,
        },
    }
