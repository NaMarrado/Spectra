import numpy as np
from scipy.linalg import block_diag

def handle_scipy_block_diag(params, inputs, request_id):
    matrices = []
    i = 1
    while f'in_{i}' in inputs:
        mat_data = inputs.get(f'in_{i}', {})
        matrices.append(np.array(mat_data.get('data', [])))
        i += 1

    if not matrices:
        matrices = [np.array(inputs.get('matrix', {}).get('data', []))]

    result = block_diag(*matrices)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
