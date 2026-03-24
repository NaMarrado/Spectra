from qutip import displace
import numpy as np

def handle_displace_operator(params, inputs, request_id):
    N = int(params.get('dimensions', 20))
    alpha_real = float(params.get('alpha_real', 1.0))
    alpha_imag = float(params.get('alpha_imag', 0.0))
    alpha = complex(alpha_real, alpha_imag)
    op = displace(N, alpha)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
