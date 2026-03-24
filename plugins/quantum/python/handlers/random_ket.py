from qutip import rand_ket
import numpy as np

def handle_random_ket(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    seed = params.get('seed', None)
    state = rand_ket(N, seed=int(seed) if seed is not None else None)
    return {'state': {'type': 'ket', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist(), 'N': N}}
