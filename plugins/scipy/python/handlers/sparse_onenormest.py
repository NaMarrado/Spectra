import numpy as np
from scipy import sparse
from scipy.sparse.linalg import onenormest


def handle_sparse_onenormest(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {}).get('data', [])
    matrix = sparse.csr_matrix(np.array(matrix_data))

    value, v, w = onenormest(matrix)

    return {
        'result': {
            'value': float(value),
            'v': v.tolist(),
            'w': w.tolist(),
        }
    }
