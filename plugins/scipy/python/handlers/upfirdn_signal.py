import numpy as np
from scipy.signal import upfirdn

def handle_upfirdn_signal(params, inputs, request_id):
    h_data = inputs.get('h', {})
    x_data = inputs.get('x', {})

    h = np.array(h_data.get('data', []))
    x = np.array(x_data.get('data', []))

    up = params.get('up', 1)
    down = params.get('down', 1)

    y = upfirdn(h, x, up, down)

    return {
        'data': y.tolist(),
        'shape': list(y.shape)
    }
