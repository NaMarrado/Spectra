import numpy as np
from scipy import sparse


def handle_sparse_matrix(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    fmt = params.get('format', 'csr')
    if fmt == 'csr':
        sp = sparse.csr_matrix(M)
    else:
        sp = sparse.csc_matrix(M)
    return {
        'result': {
            'data': sp.toarray().tolist(),
            'shape': list(sp.shape),
            'nnz': int(sp.nnz),
            'density': float(sp.nnz / (sp.shape[0] * sp.shape[1])) if sp.shape[0] * sp.shape[1] > 0 else 0.0,
            'format': fmt,
        }
    }
