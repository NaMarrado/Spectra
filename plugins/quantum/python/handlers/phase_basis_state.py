from qutip import phase_basis
import numpy as np

def handle_phase_basis_state(params, inputs, request_id):
    N = int(params.get('dimensions', 5))
    m = int(params.get('m', 0))
    phi0 = float(params.get('phi0', 0.0))
    state = phase_basis(N, m, phi0)
    return {'state': {'type': 'ket', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist()}}
