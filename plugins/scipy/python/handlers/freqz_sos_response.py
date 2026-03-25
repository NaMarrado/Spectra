import numpy as np
from scipy.signal import freqz_sos

def handle_freqz_sos_response(params, inputs, request_id):
    sos_data = inputs.get('sos', {})

    sos = np.array(sos_data.get('data', []))
    if sos.ndim == 1:
        sos = sos.reshape(-1, 6)

    worN = params.get('worN', 512)
    fs = params.get('fs', None)

    if fs and fs > 0:
        w, h = freqz_sos(sos, worN=worN, fs=fs)
    else:
        w, h = freqz_sos(sos, worN=worN)

    return {
        'frequencies': w.tolist(),
        'magnitude': np.abs(h).tolist(),
        'phase': np.angle(h).tolist()
    }
