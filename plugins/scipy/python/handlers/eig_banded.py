import numpy as np
from scipy.linalg import eig_banded

def handle_eig_banded(params, inputs, request_id):
    lower = params.get('lower', False)
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    eigenvalues, eigenvectors = eig_banded(M, lower=lower)
    return {
        'result': {
            'eigenvalues': eigenvalues.tolist(),
            'eigenvectors_real': np.real(eigenvectors).tolist(),
            'eigenvectors_imag': np.imag(eigenvectors).tolist()
        }
    }
