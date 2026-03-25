import numpy as np
from scipy.signal import zoom_fft

def handle_zoom_fft_signal(params, inputs, request_id):
    data_input = inputs.get('data', {})

    x = np.array(data_input.get('data', []))

    fn = params.get('fn', 2)
    m = params.get('m', None)
    f1 = params.get('f1', 0)
    f2 = params.get('f2', None)
    fs = params.get('fs', 2)

    if m == 0 or not m:
        m = len(x)
    if f2 == 0 or not f2:
        f2 = fn

    X = zoom_fft(x, fn, m=m, f1=f1, f2=f2, fs=fs)

    return {
        'data_real': np.real(X).tolist(),
        'data_imag': np.imag(X).tolist(),
        'shape': list(X.shape)
    }
