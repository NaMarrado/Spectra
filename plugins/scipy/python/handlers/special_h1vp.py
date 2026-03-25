import numpy as np
from scipy.special import h1vp


def handle_special_h1vp(params, inputs, request_id):
    v = float(params.get('order', 0))
    z = complex(params.get('z', '1+0j'))
    n = int(params.get('n', 1))
    result = h1vp(v, z, n=n)
    return {'result': {'value': str(result)}}
