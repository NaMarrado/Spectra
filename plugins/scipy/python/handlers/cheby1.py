import numpy as np
from scipy.signal import cheby1, sosfilt


def handle_cheby1(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    order = int(params.get('order', 4))
    rp = float(params.get('rp', 1))
    cutoff = float(params.get('cutoff', 0.1))
    btype = params.get('btype', 'low')
    fs = float(params.get('fs', 1.0))
    sos = cheby1(order, rp, cutoff, btype=btype, fs=fs, output='sos')
    filtered = sosfilt(sos, signal)
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'cheby1'}}
