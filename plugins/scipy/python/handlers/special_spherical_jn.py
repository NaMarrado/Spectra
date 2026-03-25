import numpy as np
from scipy.special import spherical_jn


def handle_special_spherical_jn(params, inputs, request_id):
    n = int(params.get('n', 0))
    z = float(params.get('z', 1.0))
    result = float(spherical_jn(n, z))
    return {'result': {'value': result}}
