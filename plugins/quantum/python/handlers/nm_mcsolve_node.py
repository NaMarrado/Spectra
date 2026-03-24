from qutip import Qobj, nm_mcsolve, basis
import numpy as np

def handle_nm_mcsolve(params, inputs, request_id):
    H = _deserialize(inputs.get('hamiltonian', {}))
    psi0 = _deserialize(inputs.get('initial_state', {}))
    t_max = float(params.get('t_max', 10.0))
    time_steps = int(params.get('time_steps', 200))
    ntraj = int(params.get('num_trajectories', 100))
    tlist = np.linspace(0, t_max, time_steps)
    rate = float(params.get('rate', 1.0))
    ops_and_rates = []
    for k, v in sorted(inputs.items()):
        if k.startswith('in_') and v and 'data_real' in v:
            ops_and_rates.append((_deserialize(v), rate))
    N = H.shape[0]
    e_ops = [basis(N, i) * basis(N, i).dag() for i in range(min(N, 20))]
    result = nm_mcsolve(H, psi0, tlist, ops_and_rates=ops_and_rates, e_ops=e_ops, ntraj=ntraj)
    populations = []
    for t_idx in range(len(tlist)):
        pop = {'time': float(tlist[t_idx])}
        for i in range(len(e_ops)):
            pop[f'state_{i}'] = float(np.real(result.expect[i][t_idx]))
        populations.append(pop)
    return {'dynamics': {'type': 'nm_mcsolve', 'populations': populations, 'num_states': len(e_ops), 'num_times': len(tlist), 't_max': t_max}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
