import numpy as np
from scipy.special import hankel1


def handle_special_hankel1(params, inputs, request_id):
    v = float(params.get('order', 0))
    z = complex(params.get('z', '1+0j'))
    result = hankel1(v, z)
    return {'result': {'value': str(result)}}
