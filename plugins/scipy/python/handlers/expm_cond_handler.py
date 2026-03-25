import numpy as np
from scipy.linalg import expm_cond

def handle_expm_cond(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))

    value = expm_cond(M)

    return {
        'result': {
            'value': float(value)
        }
    }
