import numpy as np
from scipy.linalg import rq

def handle_scipy_rq(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    R, Q = rq(M)
    return {
        'result': {
            'R': R.tolist(),
            'Q': Q.tolist(),
            'shape': list(M.shape)
        }
    }
