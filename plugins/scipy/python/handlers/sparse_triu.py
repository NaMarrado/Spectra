import numpy as np
from scipy import sparse


def handle_sparse_triu(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {}).get('data', [])
    matrix = sparse.csr_matrix(np.array(matrix_data))

    k = int(params.get('k', 0))
    fmt = params.get('format', 'csr')

    result = sparse.triu(matrix, k, format=fmt)

    return {
        'result': {
            'data': result.toarray().tolist(),
            'shape': list(result.shape),
            'nnz': int(result.nnz),
        }
    }
