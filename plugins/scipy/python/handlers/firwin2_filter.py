import json
import numpy as np
from scipy.signal import firwin2, lfilter


def handle_firwin2_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    numtaps = int(params.get('numtaps', 51))
    freq_json = params.get('freq_json', '[0, 0.5, 1]')
    gain_json = params.get('gain_json', '[1, 1, 0]')
    window = params.get('window', 'hamming')
    fs = float(params.get('fs', 1.0))
    frequencies = json.loads(freq_json)
    gains = json.loads(gain_json)
    coeffs = firwin2(numtaps, frequencies, gains, window=window, fs=fs)
    filtered = lfilter(coeffs, 1, signal)
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'firwin2'}}
