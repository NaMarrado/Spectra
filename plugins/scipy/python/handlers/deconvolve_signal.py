from scipy import signal
import numpy as np


def handle_deconvolve_signal(params, inputs, request_id):
    signal_data = np.array(inputs.get('signal', {}).get('data', []))
    divisor = np.array(inputs.get('divisor', {}).get('data', []))

    quotient, remainder = signal.deconvolve(signal_data, divisor)

    return {
        'result': {
            'quotient': quotient.tolist(),
            'remainder': remainder.tolist()
        }
    }
