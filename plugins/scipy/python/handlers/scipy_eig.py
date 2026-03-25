import numpy as np
from scipy.linalg import eig

def handle_scipy_eig(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    eigenvalues, eigenvectors = eig(M)
    return {
        'result': {
            'eigenvalues_real': np.real(eigenvalues).tolist(),
            'eigenvalues_imag': np.imag(eigenvalues).tolist(),
            'eigenvectors_real': np.real(eigenvectors).tolist(),
            'eigenvectors_imag': np.imag(eigenvectors).tolist(),
            'shape': list(eigenvectors.shape)
        }
    }
