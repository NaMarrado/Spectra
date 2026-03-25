import numpy as np
from scipy.special import k1


def handle_special_k1(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(k1(x))
    return {'result': {'value': result}}
