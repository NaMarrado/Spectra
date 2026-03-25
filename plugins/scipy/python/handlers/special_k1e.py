import numpy as np
from scipy.special import k1e


def handle_special_k1e(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(k1e(x))
    return {'result': {'value': result}}
