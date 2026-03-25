import numpy as np
from scipy.linalg import lu_solve

def handle_lu_solve(params, inputs, request_id):
    data_lu = inputs.get('lu', {})
    data_piv = inputs.get('piv', {})
    data_b = inputs.get('b', {})
    lu = np.array(data_lu.get('data', []))
    piv = np.array(data_piv.get('data', []))
    b = np.array(data_b.get('data', []))

    result = lu_solve((lu, piv), b)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
