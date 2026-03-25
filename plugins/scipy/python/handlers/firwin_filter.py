import numpy as np
from scipy.signal import firwin, lfilter


def handle_firwin_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    numtaps = int(params.get('numtaps', 51))
    cutoff = float(params.get('cutoff', 0.1))
    window = params.get('window', 'hamming')
    pass_zero = params.get('pass_zero', True)
    fs = float(params.get('fs', 1.0))
    coeffs = firwin(numtaps, cutoff, window=window, pass_zero=pass_zero, fs=fs)
    filtered = lfilter(coeffs, 1, signal)
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'firwin'}}
