from qutip import tunneling
import numpy as np

def handle_tunneling_operator(params, inputs, request_id):
    N = int(params.get('dimensions', 5))
    coupling = int(params.get('coupling', 1))
    op = tunneling(N, coupling)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
