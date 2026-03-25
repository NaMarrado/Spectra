import numpy as np
from scipy import sparse
from scipy.sparse.linalg import inv


def handle_sparse_inv(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {}).get('data', [])
    matrix = sparse.csr_matrix(np.array(matrix_data))

    result = inv(matrix)

    return {
        'result': {
            'data': result.toarray().tolist(),
            'shape': list(result.shape),
        }
    }
