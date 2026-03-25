import numpy as np
from scipy.interpolate import make_smoothing_spline


def handle_make_smoothing_spline(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    lam = params.get('lam', None)
    num_points = params.get('num_points', 100)

    if lam is not None:
        spl = make_smoothing_spline(x, y, lam=lam)
    else:
        spl = make_smoothing_spline(x, y)

    x_new = np.linspace(x.min(), x.max(), num_points)
    y_new = spl(x_new)

    return {
        'result': {
            'x': x_new.tolist(),
            'y': y_new.tolist()
        }
    }
