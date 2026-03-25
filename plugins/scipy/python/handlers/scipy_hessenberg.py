import numpy as np
from scipy.linalg import hessenberg


def handle_scipy_hessenberg(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})
    calc_q = params.get('calc_q', True)

    matrix = np.array(matrix_data.get('data', []))

    H, Q = hessenberg(matrix, calc_q=calc_q)

    return {
        'result': {
            'H': H.tolist(),
            'Q': Q.tolist(),
            'shape': list(H.shape)
        }
    }
