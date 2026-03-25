import numpy as np
from scipy.signal import sosfiltfilt


def handle_sosfiltfilt_apply(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    sos_input = inputs.get('sos', {})
    sos = np.array(sos_input.get('data', []))
    filtered = sosfiltfilt(sos, signal)
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'sosfiltfilt'}}
