import numpy as np
from scipy.linalg import cholesky

def handle_scipy_cholesky(params, inputs, request_id):
    lower = params.get('lower', False)
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    L = cholesky(M, lower=lower)
    return {
        'result': {
            'data': L.tolist(),
            'shape': list(L.shape)
        }
    }
