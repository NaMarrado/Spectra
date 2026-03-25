import numpy as np
from scipy.linalg import polar as scipy_polar

def handle_polar(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    side = params.get('side', 'right')
    u, p = scipy_polar(M, side=side)
    return {'result': {'U': u.tolist(), 'P': p.tolist(), 'shape': list(M.shape)}}
