import numpy as np
from scipy.special import rgamma


def handle_special_rgamma(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(rgamma(x))
    return {'result': {'value': result}}
