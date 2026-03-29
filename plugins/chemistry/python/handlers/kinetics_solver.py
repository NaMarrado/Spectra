import numpy as np
from scipy.integrate import solve_ivp
from scipy.constants import R as GAS_CONSTANT


def handle_kinetics_solver(params, inputs, request_id, log=None):
    reaction = inputs.get('reaction', {})
    kf = reaction.get('rate_forward', 0.1)
    kr = reaction.get('rate_reverse', 0.01)

    c1_0 = float(params.get('concentration_1', 1.0))
    c2_0 = float(params.get('concentration_2', 1.0))
    time_span = float(params.get('time_span', 10.0))
    temperature = float(params.get('temperature', 298.15))
    method = str(params.get('method', 'RK45'))
    rtol = float(params.get('rtol', 1e-3))
    atol = float(params.get('atol', 1e-6))
    max_step = float(params.get('max_step', np.inf))
    n_points = int(params.get('n_points', 200))
    first_step_raw = params.get('first_step', None)
    first_step = float(first_step_raw) if first_step_raw else None
    min_step = float(params.get('min_step', 0))

    Ea = reaction.get('activation_energy', 50.0)
    temp_factor = np.exp(-Ea * 1000 / (GAS_CONSTANT * temperature))
    kf_eff = kf * temp_factor
    kr_eff = kr * temp_factor

    if log:
        log.info(f"Arrhenius: kf={kf} * exp(-{Ea}*1000 / ({GAS_CONSTANT:.4f}*{temperature})) = {kf_eff:.6e}")
        log.info(f"Arrhenius: kr={kr} * exp(-{Ea}*1000 / ({GAS_CONSTANT:.4f}*{temperature})) = {kr_eff:.6e}")
        log.info(f"Initial: [A]₀={c1_0}, [B]₀={c2_0}, [C]₀=0")

    def ode(t, y):
        A, B, C = y
        rate = kf_eff * A * B - kr_eff * C
        return [-rate, -rate, rate]

    def ode_jac(t, y):
        A, B, C = y
        return [
            [-kf_eff * B, -kf_eff * A,  kr_eff],
            [-kf_eff * B, -kf_eff * A,  kr_eff],
            [ kf_eff * B,  kf_eff * A, -kr_eff],
        ]

    solve_kwargs = {
        'fun': ode,
        't_span': [0, time_span],
        'y0': [c1_0, c2_0, 0],
        't_eval': np.linspace(0, time_span, n_points),
        'method': method,
        'rtol': rtol,
        'atol': atol,
        'max_step': max_step,
        'jac': ode_jac,
    }
    if first_step is not None:
        solve_kwargs['first_step'] = first_step
    if min_step > 0:
        solve_kwargs['min_step'] = min_step

    if log:
        log.info(f"scipy.integrate.solve_ivp(method={method}, t_span=[0, {time_span}], y0=[{c1_0}, {c2_0}, 0], rtol={rtol}, atol={atol}, max_step={max_step}, first_step={first_step}, min_step={min_step}, n_points={n_points}, jac=analytical)")

    sol = solve_ivp(**solve_kwargs)

    if log:
        log.info(f"solve_ivp completed — success={sol.success}, {len(sol.t)} points, t=[{sol.t[0]:.4f}..{sol.t[-1]:.4f}]")
        log.info(f"Final concentrations: A={sol.y[0][-1]:.6e}, B={sol.y[1][-1]:.6e}, C={sol.y[2][-1]:.6e}")

    reactants = reaction.get('reactants', [])
    products = reaction.get('products', [])
    name_1 = reactants[0].get('formula', 'A') if len(reactants) > 0 else 'A'
    name_2 = reactants[1].get('formula', 'B') if len(reactants) > 1 else 'B'
    name_p = products[0].get('formula', 'Product') if len(products) > 0 else 'Product'

    if log:
        log.info(f"Species mapping: A={name_1}, B={name_2}, C={name_p}")

    concentration_data = []
    for i in range(len(sol.t)):
        concentration_data.append({
            'time': float(sol.t[i]),
            name_1: float(sol.y[0][i]),
            name_2: float(sol.y[1][i]),
            name_p: float(sol.y[2][i]),
        })

    return {
        'concentration_data': concentration_data,
    }
