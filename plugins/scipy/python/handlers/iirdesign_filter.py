import numpy as np
from scipy.signal import iirdesign, sosfilt


def handle_iirdesign_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    wp = float(params.get('wp', 0.1))
    ws = float(params.get('ws', 0.15))
    gpass = float(params.get('gpass', 3))
    gstop = float(params.get('gstop', 40))
    ftype = params.get('ftype', 'butter')
    fs = float(params.get('fs', 1.0))
    sos = iirdesign(wp, ws, gpass, gstop, ftype=ftype, fs=fs, output='sos')
    filtered = sosfilt(sos, signal)
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'iirdesign'}}
