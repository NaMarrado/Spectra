import numpy as np
from scipy.linalg import khatri_rao

def handle_scipy_khatri_rao(params, inputs, request_id):
    data_a = inputs.get('A', {})
    data_b = inputs.get('B', {})
    A = np.array(data_a.get('data', []))
    B = np.array(data_b.get('data', []))

    result = khatri_rao(A, B)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
