import numpy as np
from scipy.special import airy


def handle_special_airy_full(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    ai, aip, bi, bip = airy(x)
    return {'result': {'Ai': float(ai), 'Aip': float(aip), 'Bi': float(bi), 'Bip': float(bip)}}
