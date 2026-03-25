from scipy.stats import circmean
import numpy as np


def handle_circmean(params, inputs, request_id):
    data = inputs.get('data', [])
    high = params.get('high', 2 * np.pi)
    low = params.get('low', 0)

    value = circmean(data, high=high, low=low)
    return {'result': {'value': float(value)}}
