import numpy as np
from scipy.linalg import lu as scipy_lu

def handle_lu(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    p, l, u = scipy_lu(M)
    return {'result': {'P': p.tolist(), 'L': l.tolist(), 'U': u.tolist(), 'shape': list(M.shape)}}
