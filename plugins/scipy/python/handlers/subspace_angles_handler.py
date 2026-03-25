import numpy as np
from scipy.linalg import subspace_angles


def handle_subspace_angles(params, inputs, request_id):
    a_data = inputs.get('A', {})
    b_data = inputs.get('B', {})

    A = np.array(a_data.get('data', []))
    B = np.array(b_data.get('data', []))

    result = subspace_angles(A, B)

    return {
        'result': {
            'angles': result.tolist()
        }
    }
