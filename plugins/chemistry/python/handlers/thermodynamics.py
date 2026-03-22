import numpy as np


def handle_thermodynamics(params, inputs, request_id):
    reaction = inputs.get('reaction', {})
    temperature = float(params.get('temperature', 298.15))

    reactants = reaction.get('reactants', [])
    Hf_reactants = sum(r.get('delta_Hf', 0) for r in reactants)
    delta_H = -Hf_reactants
    delta_S = float(params.get('entropy_change', -0.1))
    delta_G = delta_H - temperature * delta_S

    R = 8.314
    K_eq = np.exp(-delta_G * 1000 / (R * temperature)) if abs(delta_G) < 500 else (1e10 if delta_G < 0 else 1e-10)

    return {
        'thermodynamics': {
            'delta_H_kJ': round(delta_H, 2),
            'delta_S_kJ_K': round(delta_S, 4),
            'delta_G_kJ': round(delta_G, 2),
            'K_equilibrium': round(float(K_eq), 6),
            'temperature_K': temperature,
            'spontaneous': delta_G < 0,
        },
        'spectrum': [
            {'wavelength': T, 'absorption': round(float(np.exp(-(delta_H * 1000 - T * delta_S * 1000) / (R * T))), 4) * 100, 'reflection': 0}
            for T in range(200, 800, 20)
        ],
    }
