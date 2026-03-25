import numpy as np
from scipy.signal import iircomb, sosfilt


def handle_iircomb_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    w0 = float(params.get('w0', 0.1))
    q = float(params.get('q', 30))
    ftype = params.get('ftype', 'notch')
    fs = float(params.get('fs', 1.0))
    sos = iircomb(w0, q, ftype=ftype, fs=fs)
    filtered = sosfilt(sos, signal)
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'iircomb'}}
