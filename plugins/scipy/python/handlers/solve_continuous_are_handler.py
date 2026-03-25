import numpy as np
from scipy.linalg import solve_continuous_are


def handle_solve_continuous_are(params, inputs, request_id):
    a_data = inputs.get('A', {})
    b_data = inputs.get('B', {})
    q_data = inputs.get('Q', {})
    r_data = inputs.get('R', {})

    A = np.array(a_data.get('data', []))
    B = np.array(b_data.get('data', []))
    Q = np.array(q_data.get('data', []))
    R = np.array(r_data.get('data', []))

    result = solve_continuous_are(A, B, Q, R)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
