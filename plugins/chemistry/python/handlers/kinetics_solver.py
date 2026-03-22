import numpy as np
from scipy.integrate import solve_ivp


def handle_kinetics_solver(params, inputs, request_id):
    reaction = inputs.get('reaction', {})
    kf = reaction.get('rate_forward', 0.1)
    kr = reaction.get('rate_reverse', 0.01)

    c1_0 = float(params.get('concentration_1', 1.0))
    c2_0 = float(params.get('concentration_2', 1.0))
    time_span = float(params.get('time_span', 10.0))
    temperature = float(params.get('temperature', 298.15))

    Ea = reaction.get('activation_energy', 50.0)
    R = 8.314
    temp_factor = np.exp(-Ea * 1000 / (R * temperature))
    kf_eff = kf * temp_factor
    kr_eff = kr * temp_factor

    def ode(t, y):
        A, B, C = y
        rate = kf_eff * A * B - kr_eff * C
        return [-rate, -rate, rate]

    sol = solve_ivp(ode, [0, time_span], [c1_0, c2_0, 0], t_eval=np.linspace(0, time_span, 200), method='RK45')

    reactants = reaction.get('reactants', [{}])
    name_1 = reactants[0].get('formula', 'A') if len(reactants) > 0 else 'A'
    name_2 = reactants[1].get('formula', 'B') if len(reactants) > 1 else 'B'

    concentration_data = []
    for i in range(len(sol.t)):
        concentration_data.append({
            'time': round(float(sol.t[i]), 4),
            name_1: round(float(sol.y[0][i]), 6),
            name_2: round(float(sol.y[1][i]), 6),
            'Product': round(float(sol.y[2][i]), 6),
        })

    return {
        'concentration_data': concentration_data,
        'spectrum': [
            {'wavelength': d['time'] * 100, 'absorption': d.get(name_1, 0) * 100, 'reflection': d.get('Product', 0) * 100}
            for d in concentration_data[::max(1, len(concentration_data) // 50)]
        ],
    }
