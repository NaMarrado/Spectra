import numpy as np
from scipy.special import i0e


def handle_special_i0e(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(i0e(x))
    return {'result': {'value': result}}
