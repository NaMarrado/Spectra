import numpy as np
from scipy.linalg import eigvals_banded

def handle_eigvals_banded(params, inputs, request_id):
    lower = params.get('lower', False)
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    eigenvalues = eigvals_banded(M, lower=lower)
    return {
        'result': {
            'eigenvalues': eigenvalues.tolist()
        }
    }
