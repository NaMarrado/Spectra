from qutip import rand_unitary
import numpy as np

def handle_rand_unitary(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    seed = params.get('seed', None)
    op = rand_unitary(N, seed=int(seed) if seed is not None else None)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
