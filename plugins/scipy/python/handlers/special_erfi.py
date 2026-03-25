import numpy as np
from scipy.special import erfi


def handle_special_erfi(params, inputs, request_id):
    z = float(params.get('z', 0.0))
    result = float(erfi(z))
    return {'result': {'value': result}}
