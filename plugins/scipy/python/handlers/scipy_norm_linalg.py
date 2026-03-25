import numpy as np
from scipy.linalg import norm


def handle_scipy_norm_linalg(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})
    ord_val = params.get('ord', 'fro')

    matrix = np.array(matrix_data.get('data', []))

    if ord_val == 'fro':
        result = norm(matrix, ord='fro')
    elif ord_val in ['1', '2', '-1', '-2', 'inf', '-inf', 'nuc']:
        result = norm(matrix, ord=ord_val)
    else:
        result = norm(matrix, ord=ord_val)

    return {
        'result': {
            'value': float(result)
        }
    }
