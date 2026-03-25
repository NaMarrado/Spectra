from scipy import signal
import numpy as np


def handle_gausspulse_signal(params, inputs, request_id):
    fc = params.get('fc', 1000)
    bw = params.get('bw', 0.5)
    bwr = params.get('bwr', -6)
    t_min = params.get('t_min', -0.01)
    t_max = params.get('t_max', 0.01)
    num_points = params.get('num_points', 1000)

    t = np.linspace(t_min, t_max, num_points)
    result = signal.gausspulse(t, fc=fc, bw=bw, bwr=bwr)

    return {
        'result': {
            'data': result.tolist(),
            't': t.tolist(),
            'shape': [num_points]
        }
    }
