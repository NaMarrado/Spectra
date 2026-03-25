import numpy as np
from scipy.integrate import newton_cotes

def handle_newton_cotes(params, inputs, request_id):
    rn = int(params.get('rn', 1))

    weights, error_coeff = newton_cotes(rn)

    return {
        'result': {
            'weights': weights.tolist(),
            'error_coefficient': float(error_coeff)
        }
    }
