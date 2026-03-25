import numpy as np
from scipy.fft import next_fast_len

def handle_next_fast_len(params, inputs, request_id):
    target = params.get('target', 1)
    result = next_fast_len(target)
    return {'result': {'value': int(result)}}
