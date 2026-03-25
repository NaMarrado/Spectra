import numpy as np
from scipy import sparse
from scipy.sparse.linalg import expm


def handle_sparse_expm(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {}).get('data', [])
    matrix = sparse.csr_matrix(np.array(matrix_data))

    result = expm(matrix)

    return {
        'result': {
            'data_real': np.real(result.toarray()).tolist(),
            'data_imag': np.imag(result.toarray()).tolist(),
            'shape': list(result.shape),
        }
    }
