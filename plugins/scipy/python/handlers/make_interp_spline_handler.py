import numpy as np
from scipy.interpolate import make_interp_spline


def handle_make_interp_spline(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    k = params.get('k', 3)
    num_points = params.get('num_points', 100)

    spl = make_interp_spline(x, y, k=k)
    x_new = np.linspace(x.min(), x.max(), num_points)
    y_new = spl(x_new)

    return {
        'result': {
            'x': x_new.tolist(),
            'y': y_new.tolist(),
            'knots': spl.t.tolist(),
            'coefficients': spl.c.tolist()
        }
    }
