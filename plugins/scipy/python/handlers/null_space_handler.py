import numpy as np
from scipy.linalg import null_space


def handle_null_space(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})

    matrix = np.array(matrix_data.get('data', []))

    result = null_space(matrix)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
