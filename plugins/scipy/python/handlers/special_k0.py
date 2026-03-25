import numpy as np
from scipy.special import k0


def handle_special_k0(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(k0(x))
    return {'result': {'value': result}}
