import numpy as np
from scipy.linalg import lu_factor

def handle_lu_factor(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))

    lu, piv = lu_factor(M)

    return {
        'result': {
            'lu': lu.tolist(),
            'piv': piv.tolist(),
            'shape': list(lu.shape)
        }
    }
