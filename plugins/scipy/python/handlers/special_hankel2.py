import numpy as np
from scipy.special import hankel2


def handle_special_hankel2(params, inputs, request_id):
    v = float(params.get('order', 0))
    z = complex(params.get('z', '1+0j'))
    result = hankel2(v, z)
    return {'result': {'value': str(result)}}
