import numpy as np
from scipy.linalg import bandwidth

def handle_scipy_bandwidth(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))

    lower, upper = bandwidth(M)

    return {
        'result': {
            'lower': int(lower),
            'upper': int(upper)
        }
    }
