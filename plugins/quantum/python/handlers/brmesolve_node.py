from qutip import Qobj, brmesolve, destroy, ket2dm, basis
import numpy as np


def handle_brmesolve(params, inputs, request_id):
    h_data = inputs.get('hamiltonian', {})
    state_data = inputs.get('initial_state', {})

    H = _deserialize_qobj(h_data)
    rho0 = _deserialize_qobj(state_data)
    if rho0.isket:
        rho0 = ket2dm(rho0)

    t_max = float(params.get('t_max', 10.0))
    time_steps = int(params.get('time_steps', 200))
    tlist = np.linspace(0, t_max, time_steps)

    spectral_type = params.get('spectral_density', 'ohmic')
    gamma = float(params.get('coupling_strength', 0.1))

    N = H.shape[0]
    a = destroy(N)

    if spectral_type == 'ohmic':
        a_ops = [[a + a.dag(), lambda w: gamma * w * np.exp(-abs(w) / 10.0) * (1 if w > 0 else 0)]]
    elif spectral_type == 'lorentzian':
        w0 = float(params.get('resonance_freq', 1.0))
        kappa = float(params.get('width', 0.5))
        a_ops = [[a + a.dag(), lambda w: gamma * kappa / ((w - w0)**2 + kappa**2)]]
    elif spectral_type == 'flat':
        a_ops = [[a + a.dag(), lambda w: gamma]]
    else:
        raise ValueError(f'Unknown spectral density: {spectral_type}')

    e_ops = [ket2dm(basis(N, i)) for i in range(min(N, 20))]

    result = brmesolve(H, rho0, tlist, a_ops, e_ops=e_ops)

    populations = []
    for t_idx in range(len(tlist)):
        pop = {'time': float(tlist[t_idx])}
        for i in range(len(e_ops)):
            pop[f'state_{i}'] = float(np.real(result.expect[i][t_idx]))
        populations.append(pop)

    return {
        'dynamics': {
            'type': 'brmesolve',
            'populations': populations,
            'num_states': len(e_ops),
            'num_times': len(tlist),
            't_max': t_max,
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
