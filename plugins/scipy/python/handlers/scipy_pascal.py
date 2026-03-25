import numpy as np
from scipy.linalg import pascal

def handle_scipy_pascal(params, inputs, request_id):
    n = params.get('n', 4)
    kind = params.get('kind', 'symmetric')

    result = pascal(n, kind=kind)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
