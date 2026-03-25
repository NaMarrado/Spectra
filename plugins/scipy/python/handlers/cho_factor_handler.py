import numpy as np
from scipy.linalg import cho_factor

def handle_cho_factor(params, inputs, request_id):
    lower = params.get('lower', False)
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    c, low = cho_factor(M, lower=lower)
    return {
        'result': {
            'data': c.tolist(),
            'shape': list(c.shape),
            'lower': bool(low)
        }
    }
