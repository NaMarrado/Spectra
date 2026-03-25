import numpy as np
from scipy.linalg import diagsvd

def handle_scipy_diagsvd(params, inputs, request_id):
    M = int(params.get('M', 0))
    N = int(params.get('N', 0))
    s_data = inputs.get('s_values', {})
    s = np.array(s_data.get('data', []))
    result = diagsvd(s, M, N)
    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
