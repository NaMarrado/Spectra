import numpy as np
from scipy.linalg import cossin


def handle_cossin(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})
    p = params.get('p', 0)
    q = params.get('q', 0)

    matrix = np.array(matrix_data.get('data', []))

    U1, U2, V1H, V2H, theta = cossin(p, q, matrix)

    return {
        'result': {
            'u1': U1.tolist(),
            'u2': U2.tolist(),
            'v1h': V1H.tolist(),
            'v2h': V2H.tolist(),
            'theta': theta.tolist()
        }
    }
