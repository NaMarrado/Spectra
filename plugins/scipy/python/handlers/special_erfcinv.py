import numpy as np
from scipy.special import erfcinv


def handle_special_erfcinv(params, inputs, request_id):
    y = float(params.get('y', 0.5))
    result = float(erfcinv(y))
    return {'result': {'value': result}}
