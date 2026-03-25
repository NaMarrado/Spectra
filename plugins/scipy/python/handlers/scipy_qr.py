import numpy as np
from scipy.linalg import qr

def handle_scipy_qr(params, inputs, request_id):
    mode = params.get('mode', 'full')
    pivoting = params.get('pivoting', False)
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    result = qr(M, mode=mode, pivoting=pivoting)
    if pivoting:
        Q, R, P = result
        return {
            'result': {
                'Q': Q.tolist(),
                'R': R.tolist(),
                'P': P.tolist(),
                'shape': list(M.shape)
            }
        }
    else:
        Q, R = result
        return {
            'result': {
                'Q': Q.tolist(),
                'R': R.tolist(),
                'shape': list(M.shape)
            }
        }
