import numpy as np
from scipy.special import gammaln


def handle_special_gammaln_full(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    result = float(gammaln(x))
    return {'result': {'value': result}}
