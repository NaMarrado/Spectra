from scipy.stats import circvar
import numpy as np


def handle_circvar(params, inputs, request_id):
    data = inputs.get('data', [])
    high = params.get('high', 2 * np.pi)
    low = params.get('low', 0)

    value = circvar(data, high=high, low=low)
    return {'result': {'value': float(value)}}
