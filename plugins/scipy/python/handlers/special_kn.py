import numpy as np
from scipy.special import kn


def handle_special_kn(params, inputs, request_id):
    n = int(params.get('n', 0))
    x = float(params.get('x', 1.0))
    result = float(kn(n, x))
    return {'result': {'value': result}}
