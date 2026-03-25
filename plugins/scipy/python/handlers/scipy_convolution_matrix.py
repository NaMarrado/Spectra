import numpy as np
from scipy.linalg import convolution_matrix

def handle_scipy_convolution_matrix(params, inputs, request_id):
    data = inputs.get('a', {})
    a = np.array(data.get('data', []))
    n = params.get('n', 10)
    mode = params.get('mode', 'full')

    result = convolution_matrix(a, n=n, mode=mode)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
