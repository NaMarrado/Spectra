import numpy as np
from scipy.linalg import cho_solve_banded

def handle_cho_solve_banded(params, inputs, request_id):
    lower = params.get('lower', False)
    cb_data = inputs.get('cb', {})
    b_data = inputs.get('b', {})
    cb = np.array(cb_data.get('data', []))
    b = np.array(b_data.get('data', []))
    x = cho_solve_banded((cb, lower), b)
    return {
        'result': {
            'data': x.tolist(),
            'shape': list(x.shape)
        }
    }
