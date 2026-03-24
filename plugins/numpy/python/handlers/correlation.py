import numpy as np


def handle_correlation(params, inputs, request_id):
    a_data = inputs.get('signal_a', {})
    b_data = inputs.get('signal_b', {})
    mode = params.get('mode', 'full')

    a = np.array(a_data.get('data', []))
    b = np.array(b_data.get('data', []))

    result = np.correlate(a, b, mode=mode)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape),
            'mode': mode,
        }
    }
