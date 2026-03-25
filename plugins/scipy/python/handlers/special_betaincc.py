import numpy as np
from scipy.special import betaincc


def handle_special_betaincc(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    x = float(params.get('x', 0.5))
    result = float(betaincc(a, b, x))
    return {'result': {'value': result}}
