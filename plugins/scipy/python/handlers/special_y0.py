import numpy as np
from scipy.special import y0


def handle_special_y0(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(y0(x))
    return {'result': {'value': result}}
