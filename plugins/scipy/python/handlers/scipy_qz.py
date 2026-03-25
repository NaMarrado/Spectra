import numpy as np
from scipy.linalg import qz

def handle_scipy_qz(params, inputs, request_id):
    output = params.get('output', 'real')
    A_data = inputs.get('A', {})
    B_data = inputs.get('B', {})
    A = np.array(A_data.get('data', []))
    B = np.array(B_data.get('data', []))
    AA, BB, Q, Z = qz(A, B, output=output)
    return {
        'result': {
            'AA': AA.tolist(),
            'BB': BB.tolist(),
            'Q': Q.tolist(),
            'Z': Z.tolist(),
            'shape': list(A.shape)
        }
    }
