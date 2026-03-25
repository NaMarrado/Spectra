import numpy as np
from scipy.linalg import pinvh


def handle_scipy_pinvh(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})

    matrix = np.array(matrix_data.get('data', []))

    result = pinvh(matrix)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
