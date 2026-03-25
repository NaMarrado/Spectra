from scipy import signal
import numpy as np


def handle_square_signal(params, inputs, request_id):
    freq = params.get('freq', 1)
    duration = params.get('duration', 1)
    num_points = params.get('num_points', 1000)
    duty = params.get('duty', 0.5)

    t = np.linspace(0, duration, num_points)
    phase = 2 * np.pi * freq * t
    result = signal.square(phase, duty=duty)

    return {
        'result': {
            'data': result.tolist(),
            't': t.tolist(),
            'shape': [num_points]
        }
    }
