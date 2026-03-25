import numpy as np
from scipy import sparse
from scipy.sparse.linalg import spsolve


def handle_sparse_solve(params, inputs, request_id):
    matrix_a = inputs.get('matrix_a', {})
    vector_b = inputs.get('vector_b', {})

    A_data = np.array(matrix_a.get('data', []))
    b_data = np.array(vector_b.get('data', vector_b.get('x', [])))

    A = sparse.csr_matrix(A_data)
    b = b_data if b_data.ndim > 1 else b_data.reshape(-1, 1)

    x = spsolve(A, b)

    if x.ndim == 1:
        x = x.reshape(-1, 1)

    return {
        'result': {
            'data': x.tolist(),
            'shape': list(x.shape),
        }
    }
