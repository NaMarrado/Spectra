import numpy as np
from scipy.special import gammasgn


def handle_special_gammasgn(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(gammasgn(x))
    return {'result': {'value': result}}
