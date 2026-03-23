import numpy as np
from scipy.constants import R as GAS_CONSTANT


def handle_thermodynamics(params, inputs, request_id):
    reaction = inputs.get('reaction', {})
    temperature = float(params.get('temperature', 298.15))

    reactants = reaction.get('reactants', [])
    Hf_reactants = sum(r.get('delta_Hf', 0) for r in reactants)
    delta_H = -Hf_reactants
    delta_S = float(params.get('entropy_change', -0.1))
    delta_G = delta_H - temperature * delta_S

    K_eq = np.exp(-delta_G * 1000 / (GAS_CONSTANT * temperature))

    return {
        'thermodynamics': {
            'delta_H_kJ': round(delta_H, 2),
            'delta_S_kJ_K': round(delta_S, 4),
            'delta_G_kJ': round(delta_G, 2),
            'K_equilibrium': round(float(K_eq), 6),
            'temperature_K': temperature,
            'spontaneous': delta_G < 0,
        },
    }
