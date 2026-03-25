import numpy as np
from scipy.linalg import solveh_banded


def handle_solveh_banded(params, inputs, request_id):
    ab_data = inputs.get('ab', {})
    b_data = inputs.get('b', {})
    lower = params.get('lower', True)

    ab = np.array(ab_data.get('data', []))
    b = np.array(b_data.get('data', []))

    result = solveh_banded(ab, b, lower=lower)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
