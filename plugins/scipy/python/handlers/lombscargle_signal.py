import numpy as np
from scipy.signal import lombscargle


def handle_lombscargle_signal(params, inputs, request_id):
    x_times_data = inputs.get('x_times', {})
    y_values_data = inputs.get('y_values', {})
    x = np.array(x_times_data.get('data', []))
    y = np.array(y_values_data.get('data', []))
    freq_min = float(params.get('freq_min', 0.1))
    freq_max = float(params.get('freq_max', 10))
    num_freqs = int(params.get('num_freqs', 500))

    freqs = np.linspace(freq_min, freq_max, num_freqs)
    angular_freqs = 2 * np.pi * freqs
    pgram = lombscargle(x, y, angular_freqs, normalize=True)
    return {'result': {'frequencies': freqs.tolist(), 'power': pgram.tolist()}}
