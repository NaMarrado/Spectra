import numpy as np

def handle_qr_decomposition(params, inputs, request_id):
    M = np.array(inputs.get('matrix', {}).get('data', []))
    Q, R = np.linalg.qr(M)
    return {'result': {'Q': Q.tolist(), 'R': R.tolist()}}
