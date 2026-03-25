import numpy as np
from scipy.special import betaincinv


def handle_special_betaincinv(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    y = float(params.get('y', 0.5))
    result = float(betaincinv(a, b, y))
    return {'result': {'value': result}}
