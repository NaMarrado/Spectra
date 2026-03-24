from qutip import Qobj, ssesolve, basis
import numpy as np

def handle_ssesolve(params, inputs, request_id):
    H = _deserialize(inputs.get('hamiltonian', {}))
    psi0 = _deserialize(inputs.get('initial_state', {}))
    t_max = float(params.get('t_max', 10.0))
    time_steps = int(params.get('time_steps', 200))
    ntraj = int(params.get('num_trajectories', 100))
    tlist = np.linspace(0, t_max, time_steps)
    sc_ops = [_deserialize(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    N = H.shape[0]
    e_ops = [basis(N, i) * basis(N, i).dag() for i in range(min(N, 20))]
    result = ssesolve(H, psi0, tlist, sc_ops, e_ops=e_ops, ntraj=ntraj)
    populations = []
    for t_idx in range(len(tlist)):
        pop = {'time': float(tlist[t_idx])}
        for i in range(len(e_ops)):
            pop[f'state_{i}'] = float(np.real(result.expect[i][t_idx]))
        populations.append(pop)
    return {'dynamics': {'type': 'ssesolve', 'populations': populations, 'num_states': len(e_ops), 'num_times': len(tlist), 't_max': t_max}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
