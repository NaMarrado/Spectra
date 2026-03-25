import numpy as np
from scipy.special import erfinv


def handle_special_erfinv(params, inputs, request_id):
    y = float(params.get('y', 0.5))
    result = float(erfinv(y))
    return {'result': {'value': result}}
