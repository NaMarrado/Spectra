import numpy as np
from scipy.linalg import solve_sylvester


def handle_solve_sylvester(params, inputs, request_id):
    a_data = inputs.get('A', {})
    b_data = inputs.get('B', {})
    q_data = inputs.get('Q', {})

    A = np.array(a_data.get('data', []))
    B = np.array(b_data.get('data', []))
    Q = np.array(q_data.get('data', []))

    result = solve_sylvester(A, B, Q)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
