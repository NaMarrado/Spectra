import numpy as np
from scipy.linalg import matrix_balance


def handle_matrix_balance(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})

    matrix = np.array(matrix_data.get('data', []))

    balanced, transform = matrix_balance(matrix)

    return {
        'result': {
            'balanced': balanced.tolist(),
            'transform': transform.tolist(),
            'shape': list(balanced.shape)
        }
    }
