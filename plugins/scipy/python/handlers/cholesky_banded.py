import numpy as np
from scipy.linalg import cholesky_banded

def handle_cholesky_banded(params, inputs, request_id):
    lower = params.get('lower', False)
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    c = cholesky_banded(M, lower=lower)
    return {
        'result': {
            'data': c.tolist(),
            'shape': list(c.shape)
        }
    }
