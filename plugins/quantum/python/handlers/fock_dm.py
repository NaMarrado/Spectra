from qutip import fock_dm
import numpy as np

def handle_fock_dm(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    n = int(params.get('excitation', 0))
    state = fock_dm(N, n)
    return {'state': {'type': 'dm', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist(), 'N': N, 'n': n}}
