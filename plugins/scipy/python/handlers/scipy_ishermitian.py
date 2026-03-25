import numpy as np
from scipy.linalg import ishermitian

def handle_scipy_ishermitian(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))

    value = ishermitian(M)

    return {
        'result': {
            'value': bool(value)
        }
    }
