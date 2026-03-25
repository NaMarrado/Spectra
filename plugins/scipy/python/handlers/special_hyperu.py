import numpy as np
from scipy.special import hyperu


def handle_special_hyperu(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    z = float(params.get('z', 0.0))
    result = float(hyperu(a, b, z))
    return {'result': {'value': result}}
