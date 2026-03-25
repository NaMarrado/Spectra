import numpy as np
from scipy.signal import coherence


def handle_coherence_signal(params, inputs, request_id):
    x_data = inputs.get('x', {})
    y_data = inputs.get('y', {})
    x = np.array(x_data.get('data', []))
    y = np.array(y_data.get('data', []))
    fs = float(params.get('fs', 1.0))
    nperseg = int(params.get('nperseg', 256))
    window = params.get('window', 'hann')

    f, Cxy = coherence(x, y, fs=fs, nperseg=nperseg, window=window)
    return {'result': {'frequencies': f.tolist(), 'coherence': Cxy.tolist()}}
