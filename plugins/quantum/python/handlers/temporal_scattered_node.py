from qutip import Qobj, temporal_scattered_state
import numpy as np

def handle_temporal_scattered(params, inputs, request_id):
    H = _d(inputs.get('hamiltonian', {}))
    psi0 = _d(inputs.get('initial_state', {}))
    n_emissions = int(params.get('n_emissions', 1))
    t_max = float(params.get('t_max', 10.0))
    t_steps = int(params.get('time_steps', 100))
    tlist = np.linspace(0, t_max, t_steps)
    c_ops = [_d(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    state = temporal_scattered_state(H, psi0, n_emissions, c_ops, tlist)
    return {'state': {'type': 'ket', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
