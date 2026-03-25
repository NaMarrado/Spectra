import numpy as np
from scipy.special import j1


def handle_special_j1(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(j1(x))
    return {'result': {'value': result}}
