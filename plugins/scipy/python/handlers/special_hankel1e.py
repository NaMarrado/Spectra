import numpy as np
from scipy.special import hankel1e


def handle_special_hankel1e(params, inputs, request_id):
    v = float(params.get('order', 0))
    z = complex(params.get('z', '1+0j'))
    result = hankel1e(v, z)
    return {'result': {'value': str(result)}}
