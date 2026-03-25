import numpy as np
from scipy.interpolate import Akima1DInterpolator


def handle_akima_interpolator(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    num_points = params.get('num_points', 100)

    interpolator = Akima1DInterpolator(x, y)
    x_new = np.linspace(x.min(), x.max(), num_points)
    y_new = interpolator(x_new)
    derivatives = interpolator(x_new, 1)

    return {
        'result': {
            'x': x_new.tolist(),
            'y': y_new.tolist(),
            'derivatives': derivatives.tolist()
        }
    }
