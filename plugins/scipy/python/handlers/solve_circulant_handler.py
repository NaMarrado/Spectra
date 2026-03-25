import numpy as np
from scipy.linalg import solve_circulant


def handle_solve_circulant(params, inputs, request_id):
    c_data = inputs.get('c', {})
    b_data = inputs.get('b', {})

    c = np.array(c_data.get('data', []))
    b = np.array(b_data.get('data', []))

    result = solve_circulant(c, b)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
