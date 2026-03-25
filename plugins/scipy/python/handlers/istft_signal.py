import numpy as np
from scipy.signal import istft


def handle_istft_signal(params, inputs, request_id):
    zxx_real_data = inputs.get('Zxx_real', {})
    zxx_imag_data = inputs.get('Zxx_imag', {})
    zxx_real = np.array(zxx_real_data.get('data', []))
    zxx_imag = np.array(zxx_imag_data.get('data', []))
    zxx = zxx_real + 1j * zxx_imag
    fs = float(params.get('fs', 1.0))
    nperseg = int(params.get('nperseg', 256))
    window = params.get('window', 'hann')

    t, x = istft(zxx, fs=fs, nperseg=nperseg, window=window)
    return {'result': {'times': t.tolist(), 'data': x.tolist()}}
