import numpy as np
from scipy.interpolate import make_lsq_spline


def handle_make_lsq_spline(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    k = params.get('k', 3)
    num_knots = params.get('num_knots', 10)

    t = np.linspace(x[k], x[-k-1], num_knots)

    spl = make_lsq_spline(x, y, t, k=k)
    x_new = np.linspace(x.min(), x.max(), 100)
    y_new = spl(x_new)

    return {
        'result': {
            'x': x_new.tolist(),
            'y': y_new.tolist(),
            'knots': spl.t.tolist(),
            'coefficients': spl.c.tolist(),
            'residual': float(spl.get_residual())
        }
    }
