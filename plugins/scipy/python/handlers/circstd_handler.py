from scipy.stats import circstd
import numpy as np


def handle_circstd(params, inputs, request_id):
    data = inputs.get('data', [])
    high = params.get('high', 2 * np.pi)
    low = params.get('low', 0)

    value = circstd(data, high=high, low=low)
    return {'result': {'value': float(value)}}
