from qutip import rand_stochastic
import numpy as np

def handle_rand_stochastic(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    kind = params.get('kind', 'left')
    seed = params.get('seed', None)
    op = rand_stochastic(N, kind=kind, seed=int(seed) if seed is not None else None)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
