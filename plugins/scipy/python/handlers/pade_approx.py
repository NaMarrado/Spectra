import numpy as np
from scipy.interpolate import pade


def handle_pade_approx(params, inputs, request_id):
    coef_data = inputs.get('coefficients', {})
    coefficients = np.array(coef_data.get('data', []))
    m = params.get('m', 1)
    n = params.get('n', 1)

    p, q = pade(coefficients, m, n)

    return {
        'result': {
            'numerator': p.coef.tolist(),
            'denominator': q.coef.tolist()
        }
    }
