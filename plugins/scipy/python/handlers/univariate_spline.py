import numpy as np
from scipy.interpolate import UnivariateSpline as scipy_UnivariateSpline

def handle_univariate_spline(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    smoothing_factor = float(params.get('smoothing_factor', 0))
    degree = int(params.get('degree', 3))
    num_points = int(params.get('num_points', 100))

    spl = scipy_UnivariateSpline(x, y, s=smoothing_factor, k=degree)
    x_new = np.linspace(float(x.min()), float(x.max()), num_points)
    y_new = spl(x_new)

    return {
        'result': {
            'x': x_new.tolist(),
            'y': y_new.tolist(),
            'smoothing_factor': smoothing_factor,
            'degree': degree,
            'num_points': num_points
        }
    }
