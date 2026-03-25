import numpy as np
from scipy.special import beta as scipy_beta, betainc as scipy_betainc


def handle_beta(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    func_type = params.get('function', 'beta')

    if func_type == 'betainc':
        x = float(params.get('x', 0.5))
        value = float(scipy_betainc(a, b, x))
    else:
        value = float(scipy_beta(a, b))

    return {'result': {'value': value, 'function': func_type}}
