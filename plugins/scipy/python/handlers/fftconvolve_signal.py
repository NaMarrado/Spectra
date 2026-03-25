from scipy import signal
import numpy as np


def handle_fftconvolve_signal(params, inputs, request_id):
    in1 = np.array(inputs.get('in1', {}).get('data', []))
    in2 = np.array(inputs.get('in2', {}).get('data', []))
    mode = params.get('mode', 'full')

    result = signal.fftconvolve(in1, in2, mode=mode)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
