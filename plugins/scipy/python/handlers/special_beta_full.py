import numpy as np
from scipy.special import beta


def handle_special_beta_full(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    result = float(beta(a, b))
    return {'result': {'value': result}}
