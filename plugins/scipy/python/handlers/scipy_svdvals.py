import numpy as np
from scipy.linalg import svdvals

def handle_scipy_svdvals(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    s = svdvals(M)
    return {
        'result': {
            'values': s.tolist()
        }
    }
