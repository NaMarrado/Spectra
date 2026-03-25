import numpy as np
from scipy.linalg import issymmetric

def handle_scipy_issymmetric(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))

    value = issymmetric(M)

    return {
        'result': {
            'value': bool(value)
        }
    }
