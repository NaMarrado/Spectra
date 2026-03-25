import numpy as np
from scipy import sparse
from scipy.sparse.linalg import factorized


def handle_sparse_factorized(params, inputs, request_id):
    A_data = inputs.get('A', {}).get('data', [])
    b_data = inputs.get('b', {}).get('data', inputs.get('b', {}).get('x', []))

    A = sparse.csr_matrix(np.array(A_data))
    b = np.array(b_data)

    solve_func = factorized(A)
    x = solve_func(b)

    return {
        'result': {
            'data': x.tolist() if isinstance(x, np.ndarray) else x,
            'shape': list(x.shape) if isinstance(x, np.ndarray) else None,
        }
    }
