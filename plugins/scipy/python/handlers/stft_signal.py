import numpy as np
from scipy.signal import stft


def handle_stft_signal(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    fs = float(params.get('fs', 1.0))
    nperseg = int(params.get('nperseg', 256))
    window = params.get('window', 'hann')

    f, t, Zxx = stft(signal, fs=fs, nperseg=nperseg, window=window)
    return {'result': {'frequencies': f.tolist(), 'times': t.tolist(), 'Zxx_real': np.real(Zxx).tolist(), 'Zxx_imag': np.imag(Zxx).tolist()}}
