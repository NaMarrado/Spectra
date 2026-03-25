import numpy as np
from scipy.linalg import pinv


def handle_scipy_pinv(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})

    matrix = np.array(matrix_data.get('data', []))

    result = pinv(matrix)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
