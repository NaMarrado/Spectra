import numpy as np
from scipy.signal import iirfilter, sosfilt


def handle_iirfilter_design(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    order = int(params.get('order', 4))
    wn = float(params.get('wn', 0.1))
    btype = params.get('btype', 'low')
    ftype = params.get('ftype', 'butter')
    rs = float(params.get('rs', 40))
    rp = float(params.get('rp', 1))
    fs = float(params.get('fs', 1.0))
    sos = iirfilter(order, wn, btype=btype, ftype=ftype, rs=rs, rp=rp, fs=fs, output='sos')
    filtered = sosfilt(sos, signal)
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'iirfilter'}}
