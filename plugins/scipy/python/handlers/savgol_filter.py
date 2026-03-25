import numpy as np
from scipy.signal import savgol_filter


def handle_savgol_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    window_length = int(params.get('window_length', 11))
    polyorder = int(params.get('polyorder', 3))
    result = savgol_filter(signal, window_length=window_length, polyorder=polyorder)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
