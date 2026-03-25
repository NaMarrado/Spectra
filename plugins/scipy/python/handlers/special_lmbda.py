import numpy as np
from scipy.special import lmbda


def handle_special_lmbda(params, inputs, request_id):
    v = float(params.get('order', 0))
    x = float(params.get('x', 1.0))
    result = float(lmbda(v, x))
    return {'result': {'value': result}}
