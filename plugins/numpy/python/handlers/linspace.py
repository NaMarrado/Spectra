import numpy as np


def handle_linspace(params, inputs, request_id):
    start = float(params.get('start', 0.0))
    stop = float(params.get('stop', 1.0))
    num = int(params.get('num_points', 100))

    data = np.linspace(start, stop, num)

    return {
        'data': {
            'data': data.tolist(),
            'shape': [num],
            'start': start,
            'stop': stop,
        }
    }
