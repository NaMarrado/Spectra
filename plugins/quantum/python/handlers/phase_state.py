from qutip import phase
import numpy as np

def handle_phase_state(params, inputs, request_id):
    N = int(params.get('dimensions', 5))
    phi0 = float(params.get('phi0', 0.0))
    state = phase(N, phi0)
    return {'operator': {'type': 'operator', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist()}}
