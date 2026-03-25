import numpy as np
from scipy.special import betainc


def handle_special_betainc_full(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    x = float(params.get('x', 0.5))
    result = float(betainc(a, b, x))
    return {'result': {'value': result}}
