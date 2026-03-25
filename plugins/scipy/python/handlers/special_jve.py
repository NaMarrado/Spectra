import numpy as np
from scipy.special import jve


def handle_special_jve(params, inputs, request_id):
    v = float(params.get('order', 0))
    x = float(params.get('x', 1.0))
    result = float(jve(v, x))
    return {'result': {'value': result}}
