import numpy as np
from scipy import sparse
from scipy.sparse.linalg import norm


def handle_sparse_norm(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {}).get('data', [])
    matrix = sparse.csr_matrix(np.array(matrix_data))

    ord_param = params.get('ord', 'fro')
    ord_mapping = {'fro': 'fro', '1': 1, '2': 2, 'inf': np.inf, '-1': -1, '-2': -2, '-inf': -np.inf}
    ord_val = ord_mapping.get(str(ord_param), 'fro')

    result = norm(matrix, ord=ord_val)

    return {
        'result': {
            'value': float(result),
        }
    }
