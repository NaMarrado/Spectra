import numpy as np
from scipy.linalg import qr_update

def handle_qr_update(params, inputs, request_id):
    Q_data = inputs.get('Q', {})
    R_data = inputs.get('R', {})
    u_data = inputs.get('u', {})
    v_data = inputs.get('v', {})
    Q = np.array(Q_data.get('data', []))
    R = np.array(R_data.get('data', []))
    u = np.array(u_data.get('data', []))
    v = np.array(v_data.get('data', []))
    Q_new, R_new = qr_update(Q, R, u, v)
    return {
        'result': {
            'Q': Q_new.tolist(),
            'R': R_new.tolist(),
            'shape': list(Q_new.shape)
        }
    }
