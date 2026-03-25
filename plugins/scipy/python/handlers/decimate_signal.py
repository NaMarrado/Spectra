import numpy as np
from scipy.signal import decimate


def handle_decimate_signal(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    q = int(params.get('q', 2))
    ftype = params.get('ftype', 'iir')
    zero_phase = params.get('zero_phase', True)

    decimated = decimate(signal, q, ftype=ftype, zero_phase=zero_phase)
    return {'result': {'data': decimated.tolist(), 'shape': list(decimated.shape)}}
