from qutip import qzero
import numpy as np

def handle_zero_operator(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    op = qzero(N)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist(), 'N': N}}
