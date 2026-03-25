import numpy as np
from scipy import sparse
from scipy.sparse.linalg import splu


def handle_sparse_splu(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {}).get('data', [])
    matrix = sparse.csr_matrix(np.array(matrix_data))

    lu = splu(matrix)

    L = lu.L.toarray().tolist()
    U = lu.U.toarray().tolist()
    perm_r = lu.perm_r.tolist()
    perm_c = lu.perm_c.tolist()

    return {
        'result': {
            'L': L,
            'U': U,
            'perm_r': perm_r,
            'perm_c': perm_c,
            'shape': list(matrix.shape),
        }
    }
