import numpy as np

def handle_matrix_rank(params, inputs, request_id):
    M = np.array(inputs.get('matrix', {}).get('data', []))
    rank = int(np.linalg.matrix_rank(M))
    return {'value': {'rank': rank, 'shape': list(M.shape)}}
