import numpy as np
from scipy.special import poch


def handle_special_poch(params, inputs, request_id):
    z = float(params.get('z', 1.0))
    m = float(params.get('m', 1.0))
    result = float(poch(z, m))
    return {'result': {'value': result}}
