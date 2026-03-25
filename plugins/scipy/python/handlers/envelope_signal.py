import numpy as np
from scipy import signal


def handle_envelope_signal(params, inputs, request_id):
    data = inputs.get('data', {})
    sig = np.array(data.get('data', []))
    method = params.get('method', 'hilbert')
    window_length = int(params.get('window_length', 50))

    if method == 'rms':
        envelope = signal.windows.boxcar(window_length)
        envelope = np.sqrt(np.convolve(sig**2, envelope**2, mode='same') / np.sum(envelope**2))
    else:
        envelope = np.abs(signal.hilbert(sig))

    return {'result': {'envelope': envelope.tolist(), 'shape': list(envelope.shape)}}
