import numpy as np
from scipy.special import y0_zeros


def handle_special_y0_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 10))
    result = y0_zeros(nt)
    return {'result': {'zeros': result.tolist()}}
