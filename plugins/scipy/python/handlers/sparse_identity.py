import numpy as np
from scipy import sparse


def handle_sparse_identity(params, inputs, request_id):
    n = int(params.get('n', 4))
    fmt = params.get('format', 'csr')

    result = sparse.identity(n, format=fmt)

    return {
        'result': {
            'data': result.toarray().tolist(),
            'shape': list(result.shape),
            'nnz': int(result.nnz),
        }
    }
