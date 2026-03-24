from qutip import rand_dm
import numpy as np

def handle_random_dm(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    seed = params.get('seed', None)
    state = rand_dm(N, seed=int(seed) if seed is not None else None)
    return {'state': {'type': 'dm', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist(), 'N': N}}
