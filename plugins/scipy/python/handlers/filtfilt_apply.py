import numpy as np
from scipy.signal import filtfilt


def handle_filtfilt_apply(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    coeffs_b_input = inputs.get('coeffs_b', {})
    coeffs_a_input = inputs.get('coeffs_a', {})
    coeffs_b = np.array(coeffs_b_input.get('data', []))
    coeffs_a = np.array(coeffs_a_input.get('data', []))
    filtered = filtfilt(coeffs_b, coeffs_a, signal)
    return {'result': {'data': filtered.tolist(), 'shape': list(filtered.shape), 'filter_type': 'filtfilt'}}
