import numpy as np
from scipy.linalg import eigh_tridiagonal

def handle_eigh_tridiagonal(params, inputs, request_id):
    d_data = inputs.get('diagonal', {})
    e_data = inputs.get('off_diagonal', {})
    d = np.array(d_data.get('data', []))
    e = np.array(e_data.get('data', []))
    eigenvalues, eigenvectors = eigh_tridiagonal(d, e)
    return {
        'result': {
            'eigenvalues': eigenvalues.tolist(),
            'eigenvectors': eigenvectors.tolist()
        }
    }
