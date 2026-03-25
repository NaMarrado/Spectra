import numpy as np
from scipy.optimize import nnls


def handle_nnls(params, inputs, request_id):
    matrix_a_data = inputs.get('matrix_a', {})
    matrix_a = np.array(matrix_a_data.get('data', []))

    vector_b_data = inputs.get('vector_b', {})
    vector_b = np.array(vector_b_data.get('data', []))

    x, residual = nnls(matrix_a, vector_b)

    return {
        'nnls_result': {
            'x': x.tolist(),
            'residual_norm': float(residual),
        }
    }
