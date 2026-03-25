import numpy as np
from scipy.linalg import inv


def handle_scipy_inv(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})

    matrix = np.array(matrix_data.get('data', []))

    result = inv(matrix)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
