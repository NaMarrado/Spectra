import numpy as np
from scipy import sparse


def handle_sparse_kronsum(params, inputs, request_id):
    A_data = inputs.get('A', {}).get('data', [])
    B_data = inputs.get('B', {}).get('data', [])

    A = sparse.csr_matrix(np.array(A_data))
    B = sparse.csr_matrix(np.array(B_data))

    fmt = params.get('format', 'csr')

    result = sparse.kronsum(A, B, format=fmt)

    return {
        'result': {
            'data': result.toarray().tolist(),
            'shape': list(result.shape),
            'nnz': int(result.nnz),
        }
    }
