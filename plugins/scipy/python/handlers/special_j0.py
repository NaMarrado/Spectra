import numpy as np
from scipy.special import j0


def handle_special_j0(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(j0(x))
    return {'result': {'value': result}}
