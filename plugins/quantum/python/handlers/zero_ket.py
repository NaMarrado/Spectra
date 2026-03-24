from qutip import zero_ket
import numpy as np

def handle_zero_ket(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    state = zero_ket(N)
    return {'state': {'type': 'ket', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist(), 'N': N}}
