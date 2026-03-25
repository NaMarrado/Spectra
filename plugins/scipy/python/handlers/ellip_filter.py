import numpy as np
from scipy.signal import ellip, sosfilt


def handle_ellip_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    order = int(params.get('order', 4))
    rp = float(params.get('rp', 1))
    rs = float(params.get('rs', 40))
    cutoff = float(params.get('cutoff', 0.1))
    btype = params.get('btype', 'low')
    fs = float(params.get('fs', 1.0))
    sos = ellip(order, rp, rs, cutoff, btype=btype, fs=fs, output='sos')
    filtered = sosfilt(sos, signal)
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'ellip'}}
