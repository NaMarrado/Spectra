import numpy as np
from scipy.linalg import eigvalsh

def handle_scipy_eigvalsh(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    eigenvalues = eigvalsh(M)
    return {
        'result': {
            'eigenvalues': eigenvalues.tolist()
        }
    }
