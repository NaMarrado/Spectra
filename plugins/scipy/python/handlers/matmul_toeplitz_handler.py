import numpy as np
from scipy.linalg import matmul_toeplitz

def handle_matmul_toeplitz(params, inputs, request_id):
    data_c = inputs.get('c_or_cr', {})
    data_x = inputs.get('x', {})
    c_or_cr = np.array(data_c.get('data', []))
    x = np.array(data_x.get('data', []))

    result = matmul_toeplitz(c_or_cr, x)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
