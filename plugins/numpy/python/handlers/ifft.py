import numpy as np


def handle_ifft(params, inputs, request_id):
    data = inputs.get('data', {})
    ifft_type = params.get('type', 'ifft')

    magnitudes = np.array(data.get('magnitudes', []))
    phases = np.array(data.get('phases', []))
    fft_vals = magnitudes * np.exp(1j * phases)

    if ifft_type == 'irfft':
        result = np.fft.irfft(fft_vals)
    else:
        result = np.fft.ifft(fft_vals)

    return {
        'result': {
            'data': np.real(result).tolist(),
            'shape': list(result.shape),
        }
    }
