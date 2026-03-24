import numpy as np


def handle_fft(params, inputs, request_id):
    data = inputs.get('data', {})
    fft_type = params.get('type', 'fft')

    if isinstance(data, list) and len(data) > 0 and isinstance(data[0], dict) and 'wavelength' in data[0]:
        values = np.array([d.get('absorption', 0) for d in data])
        sample_spacing = (data[-1]['wavelength'] - data[0]['wavelength']) / len(data) if len(data) > 1 else 1
    else:
        values = np.array(data.get('data', []))
        sample_spacing = float(data.get('sample_spacing', 1.0))

    if fft_type == 'rfft':
        fft_vals = np.fft.rfft(values)
        freqs = np.fft.rfftfreq(len(values), d=sample_spacing)
    elif fft_type == 'fft2':
        matrix = np.array(values)
        fft_vals = np.fft.fft2(matrix)
        return {
            'result': {
                'data_real': np.real(fft_vals).tolist(),
                'data_imag': np.imag(fft_vals).tolist(),
                'shape': list(fft_vals.shape),
                'type': 'fft2',
            }
        }
    else:
        fft_vals = np.fft.fft(values)
        freqs = np.fft.fftfreq(len(values), d=sample_spacing)

    magnitudes = np.abs(fft_vals).tolist()
    phases = np.angle(fft_vals).tolist()

    return {
        'result': {
            'frequencies': freqs.tolist(),
            'magnitudes': magnitudes,
            'phases': phases,
            'num_points': len(freqs),
            'type': fft_type,
        }
    }
