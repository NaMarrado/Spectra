import numpy as np
from scipy.special import digamma


def handle_special_digamma(params, inputs, request_id):
    z = float(params.get('z', 1.0))
    result = float(digamma(z))
    return {'result': {'value': result}}
