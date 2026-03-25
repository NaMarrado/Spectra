import numpy as np
from scipy import sparse
from scipy.sparse.linalg import matrix_power


def handle_sparse_matrix_power(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {}).get('data', [])
    matrix = sparse.csr_matrix(np.array(matrix_data))

    n = int(params.get('n', 2))

    result = matrix_power(matrix, n)

    return {
        'result': {
            'data': result.toarray().tolist(),
            'shape': list(result.shape),
        }
    }
