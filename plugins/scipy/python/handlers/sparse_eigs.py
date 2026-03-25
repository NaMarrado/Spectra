import numpy as np
from scipy import sparse
from scipy.sparse.linalg import eigs, eigsh


def handle_sparse_eigs(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})
    M = np.array(matrix_data.get('data', []))

    k = params.get('k', 6)
    hermitian = params.get('hermitian', False)
    which = params.get('which', 'LM')

    A = sparse.csr_matrix(M)

    if hermitian:
        eigenvalues, eigenvectors = eigsh(A, k=k, which=which)
        eigenvalues_real = eigenvalues.tolist()
        eigenvalues_imag = [0.0] * len(eigenvalues)
    else:
        eigenvalues, eigenvectors = eigs(A, k=k, which=which)
        eigenvalues_real = eigenvalues.real.tolist()
        eigenvalues_imag = eigenvalues.imag.tolist()

    eigenvectors_real = eigenvectors.real.tolist()
    eigenvectors_imag = eigenvectors.imag.tolist()

    return {
        'result': {
            'eigenvalues_real': eigenvalues_real,
            'eigenvalues_imag': eigenvalues_imag,
            'eigenvectors_real': eigenvectors_real,
            'eigenvectors_imag': eigenvectors_imag,
            'num_eigenvalues': int(len(eigenvalues_real)),
        }
    }
