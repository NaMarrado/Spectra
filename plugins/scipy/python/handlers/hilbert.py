import numpy as np
from scipy.signal import hilbert


def handle_hilbert(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))
    result = hilbert(signal)
    return {
        'result': {
            'analytic_signal_real': np.real(result).tolist(),
            'analytic_signal_imag': np.imag(result).tolist(),
            'amplitude_envelope': np.abs(result).tolist(),
            'instantaneous_phase': np.unwrap(np.angle(result)).tolist(),
            'shape': list(result.shape)
        }
    }
