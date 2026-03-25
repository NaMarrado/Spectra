import numpy as np
from scipy.special import hyp0f1


def handle_special_hyp0f1(params, inputs, request_id):
    v = float(params.get('v', 1.0))
    z = float(params.get('z', 0.0))
    result = float(hyp0f1(v, z))
    return {'result': {'value': result}}
