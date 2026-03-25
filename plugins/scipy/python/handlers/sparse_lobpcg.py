import numpy as np
from scipy import sparse
from scipy.sparse.linalg import lobpcg


def handle_sparse_lobpcg(params, inputs, request_id):
    A_data = inputs.get('A', {}).get('data', [])
    A = sparse.csr_matrix(np.array(A_data))

    k = int(params.get('k', 3))

    X = np.random.randn(A.shape[0], k)

    eigenvalues, eigenvectors = lobpcg(A, X, largest=True, maxiter=100)

    return {
        'result': {
            'eigenvalues': eigenvalues.tolist(),
            'eigenvectors_real': np.real(eigenvectors).tolist(),
            'eigenvectors_imag': np.imag(eigenvectors).tolist(),
        }
    }
