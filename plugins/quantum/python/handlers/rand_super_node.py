from qutip import rand_super
import numpy as np

def handle_rand_super(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    seed = params.get('seed', None)
    op = rand_super(N, seed=int(seed) if seed is not None else None)
    return {'operator': {'type': 'super-operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
