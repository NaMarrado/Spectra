import numpy as np
from scipy import sparse


def handle_sparse_find(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {}).get('data', [])
    matrix = sparse.csr_matrix(np.array(matrix_data))

    rows, cols, values = sparse.find(matrix)

    return {
        'result': {
            'rows': rows.tolist(),
            'cols': cols.tolist(),
            'values': values.tolist(),
            'nnz': int(len(values)),
        }
    }
