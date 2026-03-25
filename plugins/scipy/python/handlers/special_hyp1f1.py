import numpy as np
from scipy.special import hyp1f1


def handle_special_hyp1f1(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    z = float(params.get('z', 0.0))
    result = float(hyp1f1(a, b, z))
    return {'result': {'value': result}}
