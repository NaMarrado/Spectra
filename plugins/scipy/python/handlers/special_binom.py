import numpy as np
from scipy.special import binom


def handle_special_binom(params, inputs, request_id):
    n = float(params.get('n', 1.0))
    k = float(params.get('k', 0.0))
    result = float(binom(n, k))
    return {'result': {'value': result}}
