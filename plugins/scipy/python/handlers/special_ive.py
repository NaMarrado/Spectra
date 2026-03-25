import numpy as np
from scipy.special import ive


def handle_special_ive(params, inputs, request_id):
    v = float(params.get('order', 0))
    x = float(params.get('x', 1.0))
    result = float(ive(v, x))
    return {'result': {'value': result}}
