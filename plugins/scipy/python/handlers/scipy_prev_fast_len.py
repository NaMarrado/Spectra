import numpy as np
from scipy.fft import prev_fast_len

def handle_prev_fast_len(params, inputs, request_id):
    target = params.get('target', 1)
    result = prev_fast_len(target)
    return {'result': {'value': int(result)}}
