import numpy as np
from scipy.special import gammaincinv


def handle_special_gammaincinv(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    y = float(params.get('y', 0.5))
    result = float(gammaincinv(a, y))
    return {'result': {'value': result}}
