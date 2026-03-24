from qutip import rand_super_bcsz
import numpy as np

def handle_rand_super_bcsz(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    enforce_tp = params.get('enforce_tp', True)
    seed = params.get('seed', None)
    op = rand_super_bcsz(N, enforce_tp=bool(enforce_tp), seed=int(seed) if seed is not None else None)
    return {'operator': {'type': 'super-operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
