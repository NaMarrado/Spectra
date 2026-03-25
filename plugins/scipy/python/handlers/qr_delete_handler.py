import numpy as np
from scipy.linalg import qr_delete

def handle_qr_delete(params, inputs, request_id):
    k = int(params.get('k', 0))
    p = int(params.get('p', 1))
    which = params.get('which', 'row')
    Q_data = inputs.get('Q', {})
    R_data = inputs.get('R', {})
    Q = np.array(Q_data.get('data', []))
    R = np.array(R_data.get('data', []))
    Q_new, R_new = qr_delete(Q, R, k, p=p, which=which)
    return {
        'result': {
            'Q': Q_new.tolist(),
            'R': R_new.tolist(),
            'shape': list(Q_new.shape)
        }
    }
