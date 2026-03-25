import numpy as np
from scipy.linalg import invhilbert

def handle_scipy_invhilbert(params, inputs, request_id):
    n = params.get('n', 4)

    result = invhilbert(n)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
