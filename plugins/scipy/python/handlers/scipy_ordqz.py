import numpy as np
from scipy.linalg import ordqz

def handle_scipy_ordqz(params, inputs, request_id):
    sort = params.get('sort', 'lhp')
    A_data = inputs.get('A', {})
    B_data = inputs.get('B', {})
    A = np.array(A_data.get('data', []))
    B = np.array(B_data.get('data', []))
    AA, BB, alpha, beta, Q, Z = ordqz(A, B, sort=sort)
    return {
        'result': {
            'AA': AA.tolist(),
            'BB': BB.tolist(),
            'alpha_real': np.real(alpha).tolist(),
            'alpha_imag': np.imag(alpha).tolist(),
            'beta': beta.tolist(),
            'Q': Q.tolist(),
            'Z': Z.tolist()
        }
    }
