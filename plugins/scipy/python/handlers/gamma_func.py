import numpy as np
from scipy.special import gamma as scipy_gamma, gammaln as scipy_gammaln


def handle_gamma(params, inputs, request_id):
    value = float(params.get('value', 1.0))
    func_type = params.get('function', 'gamma')

    if func_type == 'gammaln':
        result = float(scipy_gammaln(value))
    else:
        result = float(scipy_gamma(value))

    return {'result': {'value': result, 'function': func_type}}
