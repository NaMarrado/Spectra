import numpy as np
from scipy.special import erfcx


def handle_special_erfcx(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(erfcx(x))
    return {'result': {'value': result}}
