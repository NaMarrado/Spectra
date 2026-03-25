import numpy as np
from scipy import sparse
from scipy.sparse.linalg import spsolve_triangular


def handle_sparse_spsolve_triangular(params, inputs, request_id):
    A_data = inputs.get('A', {}).get('data', [])
    b_data = inputs.get('b', {}).get('data', inputs.get('b', {}).get('x', []))

    A = sparse.csr_matrix(np.array(A_data))
    b = np.array(b_data)

    lower = params.get('lower', True)
    if isinstance(lower, str):
        lower = lower.lower() == 'true'

    x = spsolve_triangular(A, b, lower=lower)

    return {
        'result': {
            'data': x.tolist(),
            'shape': list(x.shape),
        }
    }
