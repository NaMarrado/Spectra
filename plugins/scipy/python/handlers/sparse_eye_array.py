import numpy as np
from scipy import sparse


def handle_sparse_eye_array(params, inputs, request_id):
    m = int(params.get('m', 4))
    n = params.get('n')
    n = int(n) if n is not None else m
    k = int(params.get('k', 0))
    fmt = params.get('format', 'csr')

    result = sparse.eye_array(m, n, k, format=fmt)

    return {
        'result': {
            'data': result.toarray().tolist(),
            'shape': list(result.shape),
            'nnz': int(result.nnz),
            'density': float(result.nnz / (result.shape[0] * result.shape[1])) if result.shape[0] * result.shape[1] > 0 else 0.0,
        }
    }
