import numpy as np
from scipy.special import gamma


def handle_special_gamma_full(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(gamma(x))
    return {'result': {'value': result}}
