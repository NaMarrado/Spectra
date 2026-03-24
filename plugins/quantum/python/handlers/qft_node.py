from qutip import qft
import numpy as np

def handle_qft(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    op = qft(N)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
