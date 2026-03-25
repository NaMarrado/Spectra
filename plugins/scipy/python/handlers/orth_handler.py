import numpy as np
from scipy.linalg import orth


def handle_orth(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})

    matrix = np.array(matrix_data.get('data', []))

    result = orth(matrix)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
