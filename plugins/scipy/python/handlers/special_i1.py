import numpy as np
from scipy.special import i1


def handle_special_i1(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(i1(x))
    return {'result': {'value': result}}
