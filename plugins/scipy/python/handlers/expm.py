import numpy as np
from scipy.linalg import expm as scipy_expm

def handle_expm(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    result = scipy_expm(M)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
