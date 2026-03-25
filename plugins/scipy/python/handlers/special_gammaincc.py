import numpy as np
from scipy.special import gammaincc


def handle_special_gammaincc(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    x = float(params.get('x', 0.5))
    result = float(gammaincc(a, x))
    return {'result': {'value': result}}
