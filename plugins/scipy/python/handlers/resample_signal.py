import numpy as np
from scipy.signal import resample


def handle_resample_signal(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    num = int(params.get('num', 100))

    resampled, t = resample(signal, num)
    return {'result': {'data': resampled.tolist(), 'shape': list(resampled.shape), 'resampled_x': t.tolist()}}
