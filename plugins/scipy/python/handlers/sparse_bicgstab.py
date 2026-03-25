import numpy as np
from scipy import sparse
from scipy.sparse.linalg import bicgstab


def handle_sparse_bicgstab(params, inputs, request_id):
    A_data = inputs.get('A', {}).get('data', [])
    b_data = inputs.get('b', {}).get('data', inputs.get('b', {}).get('x', []))

    A = sparse.csr_matrix(np.array(A_data))
    b = np.array(b_data)

    maxiter = int(params.get('maxiter', 1000))
    tol = float(params.get('tol', 1e-5))

    x, info = bicgstab(A, b, maxiter=maxiter, tol=tol)

    return {
        'result': {
            'data': x.tolist(),
            'info': int(info),
            'shape': list(x.shape),
        }
    }
