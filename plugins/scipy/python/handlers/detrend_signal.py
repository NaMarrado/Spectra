import numpy as np
from scipy.signal import detrend


def handle_detrend_signal(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    dtype = params.get('type', 'linear')

    detrended = detrend(signal, type=dtype)
    return {'result': {'data': detrended.tolist(), 'shape': list(detrended.shape)}}
