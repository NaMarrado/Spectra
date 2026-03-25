import numpy as np
from scipy.linalg import svd

def handle_scipy_svd(params, inputs, request_id):
    full_matrices = params.get('full_matrices', True)
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    U, s, Vh = svd(M, full_matrices=full_matrices)
    return {
        'result': {
            'U_real': np.real(U).tolist(),
            'U_imag': np.imag(U).tolist(),
            's': s.tolist(),
            'Vh_real': np.real(Vh).tolist(),
            'Vh_imag': np.imag(Vh).tolist(),
            'shape': list(M.shape)
        }
    }
