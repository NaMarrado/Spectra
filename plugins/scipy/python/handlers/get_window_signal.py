from scipy import signal
import numpy as np


def handle_get_window_signal(params, inputs, request_id):
    window = params.get('window', 'hann')
    Nx = params.get('Nx', 256)
    fftbins = params.get('fftbins', True)

    result = signal.get_window(window, Nx, fftbins=fftbins)

    return {
        'result': {
            'data': result.tolist(),
            'shape': [Nx]
        }
    }
