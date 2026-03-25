import numpy as np
from scipy.special import yn


def handle_special_yn(params, inputs, request_id):
    n = int(params.get('n', 0))
    x = float(params.get('x', 1.0))
    result = float(yn(n, x))
    return {'result': {'value': result}}
