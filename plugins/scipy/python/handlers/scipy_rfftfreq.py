import numpy as np
from scipy.fft import rfftfreq

def handle_rfftfreq(params, inputs, request_id):
    n = params.get('n', 1)
    d = params.get('d', 1.0)
    result = rfftfreq(n, d)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
