import numpy as np
from scipy.signal import savgol_coeffs

def handle_savgol_coeffs_compute(params, inputs, request_id):
    window_length = params.get('window_length', 11)
    polyorder = params.get('polyorder', 3)
    deriv = params.get('deriv', 0)
    delta = params.get('delta', 1.0)

    c = savgol_coeffs(window_length, polyorder, deriv=deriv, delta=delta)

    return {
        'coefficients': c.tolist(),
        'shape': list(c.shape)
    }
