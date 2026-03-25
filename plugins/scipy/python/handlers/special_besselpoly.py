import numpy as np
from scipy.special import besselpoly


def handle_special_besselpoly(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    lmb = float(params.get('lmb', 1.0))
    nu = float(params.get('nu', 0.0))
    result = float(besselpoly(a, lmb, nu))
    return {'result': {'value': result}}
