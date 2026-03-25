import numpy as np
from scipy.linalg import coshm

def handle_scipy_coshm(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))

    result = coshm(M)

    return {
        'result': {
            'data_real': np.real(result).tolist(),
            'data_imag': np.imag(result).tolist(),
            'shape': list(result.shape)
        }
    }
