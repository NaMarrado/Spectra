import numpy as np
from scipy.linalg import cho_solve

def handle_cho_solve(params, inputs, request_id):
    lower = params.get('lower', False)
    cho_data = inputs.get('cho_data', {})
    b_data = inputs.get('b', {})
    c = np.array(cho_data.get('data', []))
    b = np.array(b_data.get('data', []))
    x = cho_solve((c, lower), b)
    return {
        'result': {
            'data': x.tolist(),
            'shape': list(x.shape)
        }
    }
