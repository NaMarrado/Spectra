import numpy as np
from scipy.linalg import lstsq


def handle_scipy_lstsq(params, inputs, request_id):
    a_data = inputs.get('a', {})
    b_data = inputs.get('b', {})

    a = np.array(a_data.get('data', []))
    b = np.array(b_data.get('data', []))

    x, residues, rank, singular_values = lstsq(a, b)

    return {
        'result': {
            'data': x.tolist(),
            'residues': residues.tolist() if len(residues) > 0 else [],
            'rank': int(rank),
            'singular_values': singular_values.tolist()
        }
    }
