from qutip import projection
import numpy as np

def handle_projection(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    n = int(params.get('n', 0))
    m = int(params.get('m', 0))
    op = projection(N, n, m)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
