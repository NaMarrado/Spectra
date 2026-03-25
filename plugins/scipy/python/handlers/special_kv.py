import numpy as np
from scipy.special import kv


def handle_special_kv(params, inputs, request_id):
    v = float(params.get('order', 0))
    x = float(params.get('x', 1.0))
    result = float(kv(v, x))
    return {'result': {'value': result}}
