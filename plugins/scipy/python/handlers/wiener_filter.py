from scipy import signal
import numpy as np


def handle_wiener_filter(params, inputs, request_id):
    data = np.array(inputs.get('data', {}).get('data', []))
    mysize = params.get('mysize', 3)
    noise = params.get('noise', None)

    if noise is not None and noise > 0:
        result = signal.wiener(data, mysize=mysize, noise=noise)
    else:
        result = signal.wiener(data, mysize=mysize)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
