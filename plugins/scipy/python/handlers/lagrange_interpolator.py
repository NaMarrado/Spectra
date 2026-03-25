import numpy as np
from scipy.interpolate import lagrange


def handle_lagrange_interpolator(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    num_points = params.get('num_points', 100)

    poly = lagrange(x, y)
    x_new = np.linspace(x.min(), x.max(), num_points)
    y_new = poly(x_new)

    return {
        'result': {
            'x': x_new.tolist(),
            'y': y_new.tolist(),
            'coefficients': poly.coef.tolist()
        }
    }
