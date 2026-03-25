import numpy as np
from scipy.special import y1_zeros


def handle_special_y1_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 10))
    result = y1_zeros(nt)
    return {'result': {'zeros': result.tolist()}}
