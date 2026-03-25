import numpy as np
from scipy.linalg import qr_insert

def handle_qr_insert(params, inputs, request_id):
    k = int(params.get('k', 0))
    which = params.get('which', 'row')
    Q_data = inputs.get('Q', {})
    R_data = inputs.get('R', {})
    u_data = inputs.get('u', {})
    Q = np.array(Q_data.get('data', []))
    R = np.array(R_data.get('data', []))
    u = np.array(u_data.get('data', []))
    Q_new, R_new = qr_insert(Q, R, u, k, which=which)
    return {
        'result': {
            'Q': Q_new.tolist(),
            'R': R_new.tolist(),
            'shape': list(Q_new.shape)
        }
    }
