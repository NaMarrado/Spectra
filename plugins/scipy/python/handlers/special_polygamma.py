import numpy as np
from scipy.special import polygamma


def handle_special_polygamma(params, inputs, request_id):
    n = int(params.get('n', 0))
    x = float(params.get('x', 1.0))
    result = float(polygamma(n, x))
    return {'result': {'value': result}}
