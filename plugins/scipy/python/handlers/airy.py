import numpy as np
from scipy.special import airy


def handle_airy(params, inputs, request_id):
    x_min = float(params.get('x_min', -15))
    x_max = float(params.get('x_max', 5))
    num_points = int(params.get('num_points', 500))

    x_arr = np.linspace(x_min, x_max, num_points)

    ai, aip, bi, bip = airy(x_arr)

    return {
        'result': {
            'x': x_arr.tolist(),
            'Ai': ai.tolist(),
            'Aip': aip.tolist(),
            'Bi': bi.tolist(),
            'Bip': bip.tolist(),
        }
    }
