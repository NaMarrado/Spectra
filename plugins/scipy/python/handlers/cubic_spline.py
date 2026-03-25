import numpy as np
from scipy.interpolate import CubicSpline as scipy_CubicSpline

def handle_cubic_spline(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    bc_type = params.get('bc_type', 'not-a-knot')
    num_points = int(params.get('num_points', 100))

    cs = scipy_CubicSpline(x, y, bc_type=bc_type)
    x_new = np.linspace(float(x.min()), float(x.max()), num_points)
    y_new = cs(x_new)
    derivatives = cs(x_new, 1)

    return {
        'result': {
            'x': x_new.tolist(),
            'y': y_new.tolist(),
            'derivatives': derivatives.tolist(),
            'bc_type': bc_type,
            'num_points': num_points
        }
    }
