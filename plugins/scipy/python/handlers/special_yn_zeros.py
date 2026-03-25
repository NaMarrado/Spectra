import numpy as np
from scipy.special import yn_zeros


def handle_special_yn_zeros(params, inputs, request_id):
    n = int(params.get('n', 0))
    nt = int(params.get('nt', 10))
    result = yn_zeros(n, nt)
    return {'result': {'zeros': result.tolist()}}
