import numpy as np
from scipy.linalg import ldl

def handle_scipy_ldl(params, inputs, request_id):
    lower = params.get('lower', True)
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    L, D, perm = ldl(M, lower=lower)
    return {
        'result': {
            'L': L.tolist(),
            'D': D.tolist(),
            'perm': perm.tolist()
        }
    }
