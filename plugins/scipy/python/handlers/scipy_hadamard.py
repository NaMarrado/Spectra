import numpy as np
from scipy.linalg import hadamard

def handle_scipy_hadamard(params, inputs, request_id):
    n = params.get('n', 4)

    result = hadamard(n)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
