from qutip import Qobj, mesolve, ket2dm, basis
import numpy as np


def handle_mesolve(params, inputs, request_id):
    h_data = inputs.get('hamiltonian', {})
    state_data = inputs.get('initial_state', {})

    H = _deserialize_qobj(h_data)
    rho0 = _deserialize_qobj(state_data)
    if rho0.isket:
        rho0 = ket2dm(rho0)

    t_max = float(params.get('t_max', 10.0))
    time_steps = int(params.get('time_steps', 200))
    tlist = np.linspace(0, t_max, time_steps)

    c_ops = _collect_collapse_ops(inputs)

    N = H.shape[0]
    e_ops = [ket2dm(basis(N, i)) for i in range(min(N, 20))]

    result = mesolve(H, rho0, tlist, c_ops, e_ops)

    populations = []
    for t_idx in range(len(tlist)):
        pop = {'time': float(tlist[t_idx])}
        for i in range(len(e_ops)):
            pop[f'state_{i}'] = float(np.real(result.expect[i][t_idx]))
        populations.append(pop)

    return {
        'dynamics': {
            'type': 'mesolve',
            'populations': populations,
            'num_states': len(e_ops),
            'num_times': len(tlist),
            't_max': t_max,
        }
    }


def _collect_collapse_ops(inputs):
    c_ops = []
    for key, val in inputs.items():
        if key.startswith('in_') and val and 'data_real' in val:
            c_ops.append(_deserialize_qobj(val))
    c_op = inputs.get('collapse_ops', {})
    if c_op and 'data_real' in c_op:
        c_ops.append(_deserialize_qobj(c_op))
    return c_ops


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
