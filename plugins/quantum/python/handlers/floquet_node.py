from qutip import Qobj, fsesolve, basis
import numpy as np


def handle_floquet(params, inputs, request_id):
    h_data = inputs.get('hamiltonian', {})
    state_data = inputs.get('initial_state', {})

    H = _deserialize_qobj(h_data)
    psi0 = _deserialize_qobj(state_data)

    T = float(params.get('T_period', 1.0))
    t_max = float(params.get('t_max', 10.0))
    time_steps = int(params.get('time_steps', 200))
    tlist = np.linspace(0, t_max, time_steps)

    N = H.shape[0]
    e_ops = [basis(N, i) * basis(N, i).dag() for i in range(min(N, 20))]

    result = fsesolve(H, psi0, tlist, e_ops=e_ops, T=T)

    populations = []
    for t_idx in range(len(tlist)):
        pop = {'time': float(tlist[t_idx])}
        for i in range(len(e_ops)):
            pop[f'state_{i}'] = float(np.real(result.expect[i][t_idx]))
        populations.append(pop)

    return {
        'dynamics': {
            'type': 'floquet',
            'populations': populations,
            'num_states': len(e_ops),
            'num_times': len(tlist),
            'T_period': T,
            't_max': t_max,
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
