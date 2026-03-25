import numpy as np
from scipy.signal import bessel, sosfilt


def handle_bessel_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    order = int(params.get('order', 4))
    cutoff = float(params.get('cutoff', 0.1))
    btype = params.get('btype', 'low')
    fs = float(params.get('fs', 1.0))
    norm = params.get('norm', 'phase')
    sos = bessel(order, cutoff, btype=btype, fs=fs, norm=norm, output='sos')
    filtered = sosfilt(sos, signal)
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'bessel'}}
