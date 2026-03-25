import numpy as np
from scipy.spatial.geometric_slerp import geometric_slerp


def handle_spatial_geometric_slerp(params, inputs, request_id):
    start_data = inputs.get('start', {})
    start = np.array(start_data.get('value', []))

    end_data = inputs.get('end', {})
    end = np.array(end_data.get('value', []))

    num_points = int(params.get('num_points', 100))

    t = np.linspace(0, 1, num_points)
    result_points = np.array([geometric_slerp(start, end, ti) for ti in t])

    return {
        'result': {
            'value': result_points.tolist(),
            'shape': list(result_points.shape),
        }
    }
