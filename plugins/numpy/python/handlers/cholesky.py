import numpy as np

def handle_cholesky(params, inputs, request_id):
    M = np.array(inputs.get('matrix', {}).get('data', []))
    L = np.linalg.cholesky(M)
    return {'result': {'data': L.tolist(), 'shape': list(L.shape)}}
