from scipy import signal
import numpy as np


def handle_medfilt_signal(params, inputs, request_id):
    data = np.array(inputs.get('data', {}).get('data', []))
    kernel_size = params.get('kernel_size', 3)

    result = signal.medfilt(data, kernel_size=kernel_size)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
