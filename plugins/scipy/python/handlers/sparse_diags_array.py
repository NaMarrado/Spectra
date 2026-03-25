import numpy as np
from scipy import sparse
import json


def handle_sparse_diags_array(params, inputs, request_id):
    diagonals_data = inputs.get('diagonals', {}).get('data', [])
    diagonals = [np.array(d) for d in diagonals_data]

    offsets_json = params.get('offsets_json', '[]')
    try:
        offsets = json.loads(offsets_json)
    except:
        offsets = list(range(len(diagonals)))

    fmt = params.get('format', 'csr')

    result = sparse.diags_array(diagonals, offsets, format=fmt)

    return {
        'result': {
            'data': result.toarray().tolist(),
            'shape': list(result.shape),
            'nnz': int(result.nnz),
        }
    }
