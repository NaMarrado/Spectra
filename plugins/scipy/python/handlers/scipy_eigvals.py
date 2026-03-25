import numpy as np
from scipy.linalg import eigvals

def handle_scipy_eigvals(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    eigenvalues = eigvals(M)
    return {
        'result': {
            'eigenvalues_real': np.real(eigenvalues).tolist(),
            'eigenvalues_imag': np.imag(eigenvalues).tolist()
        }
    }
