import numpy as np
from scipy.special import jv, yv, iv, kv


def handle_bessel(params, inputs, request_id):
    order = int(params.get('order', 0))
    function = params.get('function', 'J')
    x_min = float(params.get('x_min', 0.1))
    x_max = float(params.get('x_max', 20))
    num_points = int(params.get('num_points', 200))

    x_arr = np.linspace(x_min, x_max, num_points)

    if function == 'J':
        result = jv(order, x_arr)
    elif function == 'Y':
        result = yv(order, x_arr)
    elif function == 'I':
        result = iv(order, x_arr)
    elif function == 'K':
        result = kv(order, x_arr)
    else:
        result = jv(order, x_arr)

    return {
        'result': {
            'x': x_arr.tolist(),
            'y': result.tolist(),
            'function': function,
            'order': order,
        }
    }
