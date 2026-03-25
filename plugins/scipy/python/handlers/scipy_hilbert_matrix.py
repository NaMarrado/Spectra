import numpy as np
from scipy.linalg import hilbert

def handle_scipy_hilbert_matrix(params, inputs, request_id):
    n = params.get('n', 4)

    result = hilbert(n)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
