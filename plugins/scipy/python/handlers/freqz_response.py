import numpy as np
from scipy.signal import freqz

def handle_freqz_response(params, inputs, request_id):
    b_data = inputs.get('b', {})
    a_data = inputs.get('a', {})

    b = np.array(b_data.get('data', []))
    a = np.array(a_data.get('data', []))

    worN = params.get('worN', 512)
    fs = params.get('fs', None)

    if fs and fs > 0:
        w, h = freqz(b, a, worN=worN, fs=fs)
    else:
        w, h = freqz(b, a, worN=worN)

    return {
        'frequencies': w.tolist(),
        'magnitude': np.abs(h).tolist(),
        'phase': np.angle(h).tolist()
    }
