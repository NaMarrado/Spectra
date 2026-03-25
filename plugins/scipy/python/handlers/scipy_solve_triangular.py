import numpy as np
from scipy.linalg import solve_triangular


def handle_scipy_solve_triangular(params, inputs, request_id):
    a_data = inputs.get('a', {})
    b_data = inputs.get('b', {})
    lower = params.get('lower', True)

    a = np.array(a_data.get('data', []))
    b = np.array(b_data.get('data', []))

    result = solve_triangular(a, b, lower=lower)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
