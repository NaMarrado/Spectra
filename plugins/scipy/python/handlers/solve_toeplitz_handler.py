import numpy as np
from scipy.linalg import solve_toeplitz


def handle_solve_toeplitz(params, inputs, request_id):
    c_or_cr_data = inputs.get('c_or_cr', {})
    b_data = inputs.get('b', {})

    c_or_cr = np.array(c_or_cr_data.get('data', []))
    b = np.array(b_data.get('data', []))

    result = solve_toeplitz(c_or_cr, b)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
