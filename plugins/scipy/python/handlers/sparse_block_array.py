import numpy as np
from scipy import sparse


def handle_sparse_block_array(params, inputs, request_id):
    blocks_input = inputs.get('blocks', {}).get('data', [])

    blocks = [[np.array(block) for block in row] for row in blocks_input]

    fmt = params.get('format', 'csr')

    result = sparse.block_array(blocks, format=fmt)

    return {
        'result': {
            'data': result.toarray().tolist(),
            'shape': list(result.shape),
            'nnz': int(result.nnz),
        }
    }
