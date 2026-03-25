import numpy as np
from scipy.linalg import eigh

def handle_scipy_eigh(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    eigenvalues, eigenvectors = eigh(M)
    return {
        'result': {
            'eigenvalues': eigenvalues.tolist(),
            'eigenvectors_real': np.real(eigenvectors).tolist(),
            'eigenvectors_imag': np.imag(eigenvectors).tolist(),
            'shape': list(eigenvectors.shape)
        }
    }
