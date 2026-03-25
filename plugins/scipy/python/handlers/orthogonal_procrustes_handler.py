import numpy as np
from scipy.linalg import orthogonal_procrustes

def handle_orthogonal_procrustes(params, inputs, request_id):
    data_a = inputs.get('A', {})
    data_b = inputs.get('B', {})
    A = np.array(data_a.get('data', []))
    B = np.array(data_b.get('data', []))

    R, scale = orthogonal_procrustes(A, B)

    return {
        'result': {
            'R': R.tolist(),
            'scale': float(scale)
        }
    }
