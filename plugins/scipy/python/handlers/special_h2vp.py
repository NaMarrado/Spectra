import numpy as np
from scipy.special import h2vp


def handle_special_h2vp(params, inputs, request_id):
    v = float(params.get('order', 0))
    z = complex(params.get('z', '1+0j'))
    n = int(params.get('n', 1))
    result = h2vp(v, z, n=n)
    return {'result': {'value': str(result)}}
