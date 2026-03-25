from scipy import signal
import numpy as np


def handle_chirp_signal(params, inputs, request_id):
    f0 = params.get('f0', 1)
    f1 = params.get('f1', 10)
    t1 = params.get('t1', 1)
    method = params.get('method', 'linear')
    num_points = params.get('num_points', 1000)
    phi = params.get('phi', 0)

    t = np.linspace(0, t1, num_points)
    result = signal.chirp(t, f0, t1, f1, method=method, phi=phi)

    return {
        'result': {
            'data': result.tolist(),
            't': t.tolist(),
            'shape': [num_points]
        }
    }
