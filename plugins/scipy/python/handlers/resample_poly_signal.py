import numpy as np
from scipy.signal import resample_poly


def handle_resample_poly_signal(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    up = int(params.get('up', 1))
    down = int(params.get('down', 2))

    resampled = resample_poly(signal, up, down)
    return {'result': {'data': resampled.tolist(), 'shape': list(resampled.shape)}}
