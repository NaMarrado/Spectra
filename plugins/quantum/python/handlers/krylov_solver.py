from qutip import Qobj, krylovsolve, basis
import numpy as np

def handle_krylov_solver(params, inputs, request_id):
    H = _deserialize(inputs.get('hamiltonian', {}))
    psi0 = _deserialize(inputs.get('initial_state', {}))
    t_max = float(params.get('t_max', 10.0))
    time_steps = int(params.get('time_steps', 200))
    krylov_dim = int(params.get('krylov_dim', 20))
    tlist = np.linspace(0, t_max, time_steps)
    N = H.shape[0]
    e_ops = [basis(N, i) * basis(N, i).dag() for i in range(min(N, 20))]
    result = krylovsolve(H, psi0, tlist, krylov_dim, e_ops=e_ops)
    populations = []
    for t_idx in range(len(tlist)):
        pop = {'time': float(tlist[t_idx])}
        for i in range(len(e_ops)):
            pop[f'state_{i}'] = float(np.real(result.expect[i][t_idx]))
        populations.append(pop)
    return {'dynamics': {'type': 'krylov', 'populations': populations, 'num_states': len(e_ops), 'num_times': len(tlist), 't_max': t_max}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
