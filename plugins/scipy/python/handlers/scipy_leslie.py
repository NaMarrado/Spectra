import numpy as np
from scipy.linalg import leslie

def handle_scipy_leslie(params, inputs, request_id):
    data_f = inputs.get('f', {})
    data_s = inputs.get('s', {})
    f = np.array(data_f.get('data', []))
    s = np.array(data_s.get('data', []))

    result = leslie(f, s)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
