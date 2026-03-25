import numpy as np
from scipy.special import yve


def handle_special_yve(params, inputs, request_id):
    v = float(params.get('order', 0))
    x = float(params.get('x', 1.0))
    result = float(yve(v, x))
    return {'result': {'value': result}}
