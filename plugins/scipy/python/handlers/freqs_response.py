import numpy as np
from scipy.signal import freqs

def handle_freqs_response(params, inputs, request_id):
    b_data = inputs.get('b', {})
    a_data = inputs.get('a', {})

    b = np.array(b_data.get('data', []))
    a = np.array(a_data.get('data', []))

    worN = params.get('worN', 200)

    w, h = freqs(b, a, worN=worN)

    return {
        'frequencies': w.tolist(),
        'magnitude': np.abs(h).tolist(),
        'phase': np.angle(h).tolist()
    }
