import numpy as np
from scipy.special import multigammaln


def handle_special_multigammaln(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    d = int(params.get('d', 1))
    result = float(multigammaln(a, d))
    return {'result': {'value': result}}
