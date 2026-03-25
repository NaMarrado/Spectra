import numpy as np
from scipy.special import gammainc


def handle_special_gammainc(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    x = float(params.get('x', 0.5))
    result = float(gammainc(a, x))
    return {'result': {'value': result}}
