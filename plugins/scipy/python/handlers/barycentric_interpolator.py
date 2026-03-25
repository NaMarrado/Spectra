import numpy as np
from scipy.interpolate import barycentric_interpolate


def handle_barycentric_interpolator(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    num_points = params.get('num_points', 100)

    x_new = np.linspace(x.min(), x.max(), num_points)
    y_new = barycentric_interpolate(x, y, x_new)

    return {
        'result': {
            'x': x_new.tolist(),
            'y': y_new.tolist()
        }
    }
