import numpy as np
from scipy.linalg import companion

def handle_scipy_companion(params, inputs, request_id):
    data = inputs.get('a', {})
    a = np.array(data.get('data', []))

    result = companion(a)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
