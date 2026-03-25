import numpy as np
from scipy.linalg import sinhm

def handle_scipy_sinhm(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))

    result = sinhm(M)

    return {
        'result': {
            'data_real': np.real(result).tolist(),
            'data_imag': np.imag(result).tolist(),
            'shape': list(result.shape)
        }
    }
