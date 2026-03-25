import numpy as np
from scipy.special import kve


def handle_special_kve(params, inputs, request_id):
    v = float(params.get('order', 0))
    x = float(params.get('x', 1.0))
    result = float(kve(v, x))
    return {'result': {'value': result}}
