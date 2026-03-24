import numpy as np


def handle_svd(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})

    M = np.array(matrix_data.get('data', []))
    U, S, Vh = np.linalg.svd(M)

    return {
        'result': {
            'U': U.tolist(),
            'S': S.tolist(),
            'Vh': Vh.tolist(),
            'rank': int(np.linalg.matrix_rank(M)),
        }
    }
