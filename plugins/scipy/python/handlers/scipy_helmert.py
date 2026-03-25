import numpy as np
from scipy.linalg import helmert

def handle_scipy_helmert(params, inputs, request_id):
    n = params.get('n', 4)

    result = helmert(n)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
