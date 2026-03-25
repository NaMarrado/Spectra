import numpy as np
from scipy.linalg import dft

def handle_scipy_dft(params, inputs, request_id):
    n = params.get('n', 4)
    scale = params.get('scale', None)
    if scale == 'None':
        scale = None

    result = dft(n, scale=scale)

    return {
        'result': {
            'data_real': np.real(result).tolist(),
            'data_imag': np.imag(result).tolist(),
            'shape': list(result.shape)
        }
    }
