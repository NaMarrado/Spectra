import numpy as np
from scipy.special import jv


def handle_special_jv(params, inputs, request_id):
    v = float(params.get('order', 0))
    x = float(params.get('x', 1.0))
    result = float(jv(v, x))
    return {'result': {'value': result}}
