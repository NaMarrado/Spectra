import numpy as np
from scipy import sparse


def handle_sparse_random(params, inputs, request_id):
    m = int(params.get('m', 10))
    n = int(params.get('n', 10))
    density = float(params.get('density', 0.1))
    fmt = params.get('format', 'csr')
    seed = params.get('seed', None)

    if seed is not None:
        seed = int(seed)

    result = sparse.random(m, n, density=density, format=fmt, random_state=seed)

    actual_density = float(result.nnz / (m * n)) if m * n > 0 else 0.0

    return {
        'result': {
            'data': result.toarray().tolist(),
            'shape': list(result.shape),
            'nnz': int(result.nnz),
            'density_actual': actual_density,
        }
    }
