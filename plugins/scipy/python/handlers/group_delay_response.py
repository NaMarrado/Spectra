import numpy as np
from scipy.signal import group_delay

def handle_group_delay_response(params, inputs, request_id):
    b_data = inputs.get('b', {})
    a_data = inputs.get('a', {})

    b = np.array(b_data.get('data', []))
    a = np.array(a_data.get('data', []))

    worN = params.get('worN', 512)
    fs = params.get('fs', None)

    if fs and fs > 0:
        w, gd = group_delay((b, a), w=worN, fs=fs)
    else:
        w, gd = group_delay((b, a), w=worN)

    return {
        'frequencies': w.tolist(),
        'group_delay': gd.tolist()
    }
