import numpy as np
from scipy.special import k0e


def handle_special_k0e(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(k0e(x))
    return {'result': {'value': result}}
