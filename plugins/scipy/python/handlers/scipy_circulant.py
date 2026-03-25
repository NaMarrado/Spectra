import numpy as np
from scipy.linalg import circulant

def handle_scipy_circulant(params, inputs, request_id):
    data = inputs.get('c', {})
    c = np.array(data.get('data', []))

    result = circulant(c)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
