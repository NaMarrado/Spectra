from scipy import signal
import numpy as np


def handle_hilbert2_signal(params, inputs, request_id):
    data = np.array(inputs.get('data', {}).get('data', []))

    result = signal.hilbert2(data)

    data_real = np.real(result).tolist()
    data_imag = np.imag(result).tolist()
    amplitude = np.abs(result).tolist()

    return {
        'result': {
            'data_real': data_real,
            'data_imag': data_imag,
            'amplitude': amplitude,
            'shape': list(result.shape)
        }
    }
