import numpy as np
from scipy.signal import firwin2, convolve2d


def handle_firwin_2d_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    numtaps = int(params.get('numtaps', 11))
    cutoff = float(params.get('cutoff', 0.1))
    window = params.get('window', 'hamming')
    fs = float(params.get('fs', 1.0))
    kern_1d = firwin2(numtaps, [0, cutoff, 1], [1, 1, 0], window=window, fs=fs)
    kernel = np.outer(kern_1d, kern_1d)
    filtered = convolve2d(signal, kernel, mode='same')
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'firwin_2d'}}
