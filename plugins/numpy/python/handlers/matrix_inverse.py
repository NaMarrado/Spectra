import numpy as np


def handle_matrix_inverse(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})

    M = np.array(matrix_data.get('data', []))
    inv = np.linalg.inv(M)

    return {
        'inverse': {
            'data': inv.tolist(),
            'shape': list(inv.shape),
        }
    }
