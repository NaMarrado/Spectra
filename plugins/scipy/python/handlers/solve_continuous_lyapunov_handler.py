import numpy as np
from scipy.linalg import solve_continuous_lyapunov


def handle_solve_continuous_lyapunov(params, inputs, request_id):
    a_data = inputs.get('A', {})
    q_data = inputs.get('Q', {})

    A = np.array(a_data.get('data', []))
    Q = np.array(q_data.get('data', []))

    result = solve_continuous_lyapunov(A, Q)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
