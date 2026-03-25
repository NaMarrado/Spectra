import numpy as np
from scipy.special import jn


def handle_special_jn(params, inputs, request_id):
    n = int(params.get('n', 0))
    x = float(params.get('x', 1.0))
    result = float(jn(n, x))
    return {'result': {'value': result}}
