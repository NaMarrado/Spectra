from scipy import signal
import numpy as np


def handle_correlate_signal(params, inputs, request_id):
    signal1 = np.array(inputs.get('signal1', {}).get('data', []))
    signal2 = np.array(inputs.get('signal2', {}).get('data', []))
    mode = params.get('mode', 'full')
    method = params.get('method', 'auto')

    result = signal.correlate(signal1, signal2, mode=mode, method=method)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
