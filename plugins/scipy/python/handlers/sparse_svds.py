import numpy as np
from scipy import sparse
from scipy.sparse.linalg import svds


def handle_sparse_svds(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {}).get('data', [])
    matrix = sparse.csr_matrix(np.array(matrix_data))

    k = int(params.get('k', 6))
    which = params.get('which', 'LM')

    U, s, Vh = svds(matrix, k=k, which=which)

    return {
        'result': {
            'U_real': np.real(U).tolist(),
            'U_imag': np.imag(U).tolist(),
            's': s.tolist(),
            'Vh_real': np.real(Vh).tolist(),
            'Vh_imag': np.imag(Vh).tolist(),
        }
    }
