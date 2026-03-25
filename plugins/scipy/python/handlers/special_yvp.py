import numpy as np
from scipy.special import yvp


def handle_special_yvp(params, inputs, request_id):
    v = float(params.get('order', 0))
    x = float(params.get('x', 1.0))
    n = int(params.get('n', 1))
    result = float(yvp(v, x, n=n))
    return {'result': {'value': result}}
