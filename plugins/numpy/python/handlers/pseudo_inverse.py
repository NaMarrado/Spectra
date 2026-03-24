import numpy as np

def handle_pseudo_inverse(params, inputs, request_id):
    M = np.array(inputs.get('matrix', {}).get('data', []))
    pinv = np.linalg.pinv(M)
    return {'inverse': {'data': pinv.tolist(), 'shape': list(pinv.shape)}}
