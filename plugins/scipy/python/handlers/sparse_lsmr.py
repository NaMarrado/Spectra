import numpy as np
from scipy import sparse
from scipy.sparse.linalg import lsmr


def handle_sparse_lsmr(params, inputs, request_id):
    A_data = inputs.get('A', {}).get('data', [])
    b_data = inputs.get('b', {}).get('data', inputs.get('b', {}).get('x', []))

    A = sparse.csr_matrix(np.array(A_data))
    b = np.array(b_data)

    maxiter = int(params.get('maxiter', 1000))
    tol = float(params.get('tol', 1e-5))

    x, istop, itn, normr, normar, norma, conda, normx = lsmr(A, b, maxiter=maxiter, atol=tol, btol=tol)

    return {
        'result': {
            'data': x.tolist(),
            'istop': int(istop),
            'itn': int(itn),
            'normr': float(normr),
            'normar': float(normar),
            'norma': float(norma),
            'conda': float(conda),
            'normx': float(normx),
        }
    }
