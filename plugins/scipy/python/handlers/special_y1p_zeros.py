import numpy as np
from scipy.special import y1p_zeros


def handle_special_y1p_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 10))
    result = y1p_zeros(nt)
    return {'result': {'zeros': result.tolist()}}
