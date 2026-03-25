from scipy import signal
import numpy as np


def handle_correlate2d_signal(params, inputs, request_id):
    in1 = np.array(inputs.get('in1', {}).get('data', []))
    in2 = np.array(inputs.get('in2', {}).get('data', []))
    mode = params.get('mode', 'full')
    boundary = params.get('boundary', 'fill')

    result = signal.correlate2d(in1, in2, mode=mode, boundary=boundary)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
