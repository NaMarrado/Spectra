import numpy as np
from scipy.special import i0


def handle_special_i0(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(i0(x))
    return {'result': {'value': result}}
