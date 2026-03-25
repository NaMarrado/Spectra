import numpy as np
from scipy.interpolate import RegularGridInterpolator


def handle_regular_grid_interpolator(params, inputs, request_id):
    grid_data = inputs.get('grid_data', {})
    points = [np.array(p) for p in grid_data.get('points', [])]
    values = np.array(grid_data.get('values', []))
    method = params.get('method', 'linear')
    num_points = params.get('num_points', 50)

    interpolator = RegularGridInterpolator(points, values, method=method)

    ranges = [np.linspace(p.min(), p.max(), num_points) for p in points]
    mesh = np.meshgrid(*ranges, indexing='ij')
    xi = np.array([m.ravel() for m in mesh]).T

    data = interpolator(xi)

    return {
        'result': {
            'data': data.tolist(),
            'shape': list(data.shape),
            'method': method
        }
    }
