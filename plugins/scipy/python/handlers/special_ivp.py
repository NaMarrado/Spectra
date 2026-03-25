import numpy as np
from scipy.special import ivp


def handle_special_ivp(params, inputs, request_id):
    v = float(params.get('order', 0))
    x = float(params.get('x', 1.0))
    n = int(params.get('n', 1))
    result = float(ivp(v, x, n=n))
    return {'result': {'value': result}}
