import numpy as np
from scipy.interpolate import RBFInterpolator as scipy_RBFInterpolator

def handle_rbf_interpolator(params, inputs, request_id):
    points_data = inputs.get('points', {})
    points = np.array(points_data.get('data', []))

    values_data = inputs.get('values', {})
    values = np.array(values_data.get('data', []))

    kernel = params.get('kernel', 'thin_plate_spline')
    grid_size = int(params.get('grid_size', 50))

    x_min, x_max = float(np.min(points[:, 0])), float(np.max(points[:, 0]))
    y_min, y_max = float(np.min(points[:, 1])), float(np.max(points[:, 1]))

    x_grid = np.linspace(x_min, x_max, grid_size)
    y_grid = np.linspace(y_min, y_max, grid_size)
    X, Y = np.meshgrid(x_grid, y_grid)
    grid_points = np.column_stack([X.ravel(), Y.ravel()])

    rbf = scipy_RBFInterpolator(points, values, kernel=kernel)
    grid_values = rbf(grid_points)
    grid_values = grid_values.reshape(grid_size, grid_size)

    return {
        'result': {
            'data': grid_values.tolist(),
            'shape': [grid_size, grid_size],
            'x_range': [x_min, x_max],
            'y_range': [y_min, y_max],
            'kernel': kernel
        }
    }
