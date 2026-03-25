import numpy as np
from scipy.linalg import fiedler_companion

def handle_scipy_fiedler_companion(params, inputs, request_id):
    data = inputs.get('a', {})
    a = np.array(data.get('data', []))

    result = fiedler_companion(a)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
