import numpy as np
from scipy.signal import welch


def handle_welch(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    fs = float(params.get('fs', 1.0))
    nperseg = int(params.get('nperseg', 256))
    window = params.get('window', 'hann')
    frequencies, psd = welch(signal, fs=fs, nperseg=nperseg, window=window)
    return {'result': {'wlist': frequencies.tolist(), 'spectrum': psd.tolist()}}
