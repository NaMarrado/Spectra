import numpy as np
from scipy.fft import fhtoffset

def handle_fhtoffset(params, inputs, request_id):
    dln = params.get('dln', 0.0)
    mu = params.get('mu', 0.0)
    result = fhtoffset(dln, mu)
    return {'result': {'value': float(result)}}
