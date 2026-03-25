import numpy as np
from scipy.linalg import solve


def handle_scipy_solve(params, inputs, request_id):
    a_data = inputs.get('a', {})
    b_data = inputs.get('b', {})
    assume_a = params.get('assume_a', 'gen')

    a = np.array(a_data.get('data', []))
    b = np.array(b_data.get('data', []))

    result = solve(a, b, assume_a=assume_a)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
