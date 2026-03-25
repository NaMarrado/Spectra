import numpy as np
from scipy import sparse


def handle_sparse_block_diag(params, inputs, request_id):
    A_data = inputs.get('A', {}).get('data', [])
    B_data = inputs.get('B', {}).get('data', [])

    matrices = [np.array(A_data), np.array(B_data)]

    fmt = params.get('format', 'csr')

    result = sparse.block_diag(matrices, format=fmt)

    return {
        'result': {
            'data': result.toarray().tolist(),
            'shape': list(result.shape),
            'nnz': int(result.nnz),
        }
    }
