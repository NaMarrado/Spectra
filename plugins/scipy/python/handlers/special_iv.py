import numpy as np
from scipy.special import iv


def handle_special_iv(params, inputs, request_id):
    v = float(params.get('order', 0))
    x = float(params.get('x', 1.0))
    result = float(iv(v, x))
    return {'result': {'value': result}}
