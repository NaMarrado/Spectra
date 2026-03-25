import numpy as np
from scipy.signal import periodogram


def handle_periodogram_psd(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    fs = float(params.get('fs', 1.0))
    window = params.get('window', 'hann')
    scaling = params.get('scaling', 'density')

    f, Pxx = periodogram(signal, fs=fs, window=window, scaling=scaling)
    return {'result': {'frequencies': f.tolist(), 'psd': Pxx.tolist()}}
