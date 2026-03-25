import numpy as np
from scipy.linalg import cdf2rdf


def handle_cdf2rdf(params, inputs, request_id):
    w_data = inputs.get('w', {})
    v_data = inputs.get('v', {})

    w = np.array(w_data.get('data', []))
    v = np.array(v_data.get('data', []))

    w_real, v_real = cdf2rdf(w, v)

    return {
        'result': {
            'w_real': w_real.tolist(),
            'v_real': v_real.tolist(),
            'shape': list(v_real.shape)
        }
    }
