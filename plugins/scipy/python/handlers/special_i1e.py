import numpy as np
from scipy.special import i1e


def handle_special_i1e(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(i1e(x))
    return {'result': {'value': result}}
