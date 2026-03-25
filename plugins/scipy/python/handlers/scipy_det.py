import numpy as np
from scipy.linalg import det


def handle_scipy_det(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})

    matrix = np.array(matrix_data.get('data', []))

    result = det(matrix)

    return {
        'result': {
            'value': float(result.real) if np.iscomplexobj(result) else float(result),
            'is_complex': bool(np.iscomplexobj(result))
        }
    }
