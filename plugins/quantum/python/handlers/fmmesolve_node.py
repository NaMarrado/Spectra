from qutip import Qobj, fmmesolve, ket2dm, basis
import numpy as np

def handle_fmmesolve(params, inputs, request_id):
    H = _deserialize(inputs.get('hamiltonian', {}))
    rho0 = _deserialize(inputs.get('initial_state', {}))
    if rho0.isket: rho0 = ket2dm(rho0)
    t_max = float(params.get('t_max', 10.0))
    time_steps = int(params.get('time_steps', 200))
    T = float(params.get('T_period', 1.0))
    w_th = float(params.get('w_th', 0.0))
    tlist = np.linspace(0, t_max, time_steps)
    c_ops = [_deserialize(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    N = H.shape[0]
    e_ops = [ket2dm(basis(N, i)) for i in range(min(N, 20))]
    result = fmmesolve(H, rho0, tlist, c_ops=c_ops if c_ops else None, T=T, w_th=w_th, e_ops=e_ops)
    populations = []
    for t_idx in range(len(tlist)):
        pop = {'time': float(tlist[t_idx])}
        for i in range(len(e_ops)):
            pop[f'state_{i}'] = float(np.real(result.expect[i][t_idx]))
        populations.append(pop)
    return {'dynamics': {'type': 'fmmesolve', 'populations': populations, 'num_states': len(e_ops), 'num_times': len(tlist), 't_max': t_max}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
