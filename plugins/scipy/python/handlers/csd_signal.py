import numpy as np
from scipy.signal import csd


def handle_csd_signal(params, inputs, request_id):
    x_data = inputs.get('x', {})
    y_data = inputs.get('y', {})
    x = np.array(x_data.get('data', []))
    y = np.array(y_data.get('data', []))
    fs = float(params.get('fs', 1.0))
    nperseg = int(params.get('nperseg', 256))
    window = params.get('window', 'hann')

    f, Pxy = csd(x, y, fs=fs, nperseg=nperseg, window=window)
    return {'result': {'frequencies': f.tolist(), 'csd_real': np.real(Pxy).tolist(), 'csd_imag': np.imag(Pxy).tolist()}}
