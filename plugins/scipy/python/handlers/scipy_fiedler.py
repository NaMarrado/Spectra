import numpy as np
from scipy.linalg import fiedler

def handle_scipy_fiedler(params, inputs, request_id):
    data = inputs.get('a', {})
    a = np.array(data.get('data', []))

    result = fiedler(a)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
