import numpy as np
from scipy.special import gammainccinv


def handle_special_gammainccinv(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    y = float(params.get('y', 0.5))
    result = float(gammainccinv(a, y))
    return {'result': {'value': result}}
