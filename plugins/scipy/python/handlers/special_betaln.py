import numpy as np
from scipy.special import betaln


def handle_special_betaln(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    result = float(betaln(a, b))
    return {'result': {'value': result}}
