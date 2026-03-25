import numpy as np
from scipy.special import hyp2f1


def handle_special_hyp2f1(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    c = float(params.get('c', 1.0))
    z = float(params.get('z', 0.0))
    result = float(hyp2f1(a, b, c, z))
    return {'result': {'value': result}}
