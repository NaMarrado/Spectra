from scipy import signal
import numpy as np


def handle_sawtooth_signal(params, inputs, request_id):
    freq = params.get('freq', 1)
    duration = params.get('duration', 1)
    num_points = params.get('num_points', 1000)
    width = params.get('width', 1)

    t = np.linspace(0, duration, num_points)
    phase = 2 * np.pi * freq * t
    result = signal.sawtooth(phase, width=width)

    return {
        'result': {
            'data': result.tolist(),
            't': t.tolist(),
            'shape': [num_points]
        }
    }
