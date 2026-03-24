import numpy as np


def handle_eigenvalues(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})
    hermitian = params.get('hermitian', False)

    M = np.array(matrix_data.get('data', []))

    if hermitian:
        eigenvalues, eigenvectors = np.linalg.eigh(M)
    else:
        eigenvalues, eigenvectors = np.linalg.eig(M)

    return {
        'result': {
            'eigenvalues_real': np.real(eigenvalues).tolist(),
            'eigenvalues_imag': np.imag(eigenvalues).tolist(),
            'eigenvectors_real': np.real(eigenvectors).tolist(),
            'eigenvectors_imag': np.imag(eigenvectors).tolist(),
            'num_eigenvalues': len(eigenvalues),
        }
    }
