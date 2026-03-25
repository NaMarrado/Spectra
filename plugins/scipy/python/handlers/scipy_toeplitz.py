import json
import numpy as np
from scipy.linalg import toeplitz

def handle_scipy_toeplitz(params, inputs, request_id):
    data = inputs.get('c', {})
    c = np.array(data.get('data', []))
    r_json = params.get('r_json', None)

    if r_json:
        r = np.array(json.loads(r_json))
        result = toeplitz(c, r=r)
    else:
        result = toeplitz(c)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
