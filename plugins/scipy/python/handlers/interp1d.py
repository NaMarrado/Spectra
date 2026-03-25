import numpy as np
from scipy.interpolate import interp1d as scipy_interp1d

def handle_interp1d(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    kind = params.get('kind', 'linear')
    num_points = int(params.get('num_points', 100))

    f = scipy_interp1d(x, y, kind=kind)
    x_new = np.linspace(float(x.min()), float(x.max()), num_points)
    y_new = f(x_new)

    return {
        'result': {
            'x': x_new.tolist(),
            'y': y_new.tolist(),
            'kind': kind,
            'num_points': num_points
        }
    }
