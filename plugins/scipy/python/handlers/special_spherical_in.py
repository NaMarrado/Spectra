import numpy as np
from scipy.special import spherical_in


def handle_special_spherical_in(params, inputs, request_id):
    n = int(params.get('n', 0))
    z = float(params.get('z', 1.0))
    result = float(spherical_in(n, z))
    return {'result': {'value': result}}
