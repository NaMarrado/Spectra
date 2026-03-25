import numpy as np
from scipy import sparse
from scipy.sparse.linalg import spilu


def handle_sparse_spilu(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {}).get('data', [])
    matrix = sparse.csr_matrix(np.array(matrix_data))

    drop_tol = float(params.get('drop_tol', 1e-4))

    ilu = spilu(matrix, drop_tol=drop_tol)

    L = ilu.L.toarray().tolist()
    U = ilu.U.toarray().tolist()
    perm_r = ilu.perm_r.tolist()
    perm_c = ilu.perm_c.tolist()

    return {
        'result': {
            'L': L,
            'U': U,
            'perm_r': perm_r,
            'perm_c': perm_c,
            'shape': list(matrix.shape),
        }
    }
