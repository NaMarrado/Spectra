import numpy as np
from scipy.linalg import invpascal

def handle_scipy_invpascal(params, inputs, request_id):
    n = params.get('n', 4)
    kind = params.get('kind', 'symmetric')

    result = invpascal(n, kind=kind)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
