import numpy as np
from scipy.special import riccati_yn


def handle_special_riccati_yn(params, inputs, request_id):
    n = int(params.get('n', 0))
    x = float(params.get('x', 1.0))
    yn, ynp = riccati_yn(n, x)
    return {'result': {'yn': float(yn), 'ynp': float(ynp)}}
