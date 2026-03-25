import numpy as np
from scipy.linalg import qr_multiply

def handle_qr_multiply(params, inputs, request_id):
    mode = params.get('mode', 'left')
    a_data = inputs.get('a', {})
    c_data = inputs.get('c', {})
    a = np.array(a_data.get('data', []))
    c = np.array(c_data.get('data', []))
    result = qr_multiply(a, c, mode=mode)
    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
