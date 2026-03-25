import numpy as np
from scipy.special import jn_zeros


def handle_special_jn_zeros(params, inputs, request_id):
    n = int(params.get('n', 0))
    nt = int(params.get('nt', 10))
    result = jn_zeros(n, nt)
    return {'result': {'zeros': result.tolist()}}
