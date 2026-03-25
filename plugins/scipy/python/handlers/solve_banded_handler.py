import numpy as np
from scipy.linalg import solve_banded


def handle_solve_banded(params, inputs, request_id):
    ab_data = inputs.get('ab', {})
    b_data = inputs.get('b', {})
    l = params.get('l', 0)
    u = params.get('u', 0)

    ab = np.array(ab_data.get('data', []))
    b = np.array(b_data.get('data', []))

    result = solve_banded((l, u), ab, b)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
