import numpy as np
from scipy.fft import fftfreq

def handle_fftfreq(params, inputs, request_id):
    n = params.get('n', 1)
    d = params.get('d', 1.0)
    result = fftfreq(n, d)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
