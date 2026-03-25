import numpy as np
from scipy.special import y1


def handle_special_y1(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(y1(x))
    return {'result': {'value': result}}
