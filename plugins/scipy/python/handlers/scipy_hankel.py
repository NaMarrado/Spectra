import json
import numpy as np
from scipy.linalg import hankel

def handle_scipy_hankel(params, inputs, request_id):
    data = inputs.get('c', {})
    c = np.array(data.get('data', []))
    r_json = params.get('r_json', None)

    if r_json:
        r = np.array(json.loads(r_json))
        result = hankel(c, r=r)
    else:
        result = hankel(c)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
