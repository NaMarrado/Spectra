from qutip import squeeze
import numpy as np

def handle_squeeze_operator(params, inputs, request_id):
    N = int(params.get('dimensions', 20))
    z_real = float(params.get('z_real', 0.5))
    z_imag = float(params.get('z_imag', 0.0))
    z = complex(z_real, z_imag)
    op = squeeze(N, z)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
