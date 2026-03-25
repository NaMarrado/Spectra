import numpy as np
from scipy import sparse
from scipy.sparse.linalg import expm_multiply


def handle_sparse_expm_multiply(params, inputs, request_id):
    A_data = inputs.get('A', {}).get('data', [])
    B_data = inputs.get('B', {}).get('data', inputs.get('B', {}).get('x', []))

    A = sparse.csr_matrix(np.array(A_data))
    B = np.array(B_data)

    result = expm_multiply(A, B)

    if isinstance(result, np.ndarray):
        return {
            'result': {
                'data_real': np.real(result).tolist(),
                'data_imag': np.imag(result).tolist(),
                'shape': list(result.shape),
            }
        }
    else:
        return {
            'result': {
                'data_real': np.real(result.toarray()).tolist(),
                'data_imag': np.imag(result.toarray()).tolist(),
                'shape': list(result.shape),
            }
        }
