import numpy as np
from scipy.special import spherical_yn


def handle_special_spherical_yn(params, inputs, request_id):
    n = int(params.get('n', 0))
    z = float(params.get('z', 1.0))
    result = float(spherical_yn(n, z))
    return {'result': {'value': result}}
