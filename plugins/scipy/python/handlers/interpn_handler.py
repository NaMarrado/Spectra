import numpy as np
from scipy.interpolate import interpn


def handle_interpn(params, inputs, request_id):
    points = inputs.get('points', {})
    points_list = [np.array(p) for p in points.get('data', [])]
    values = np.array(inputs.get('values', {}).get('data', []))
    xi = inputs.get('xi', {})
    xi_data = np.array(xi.get('data', []))
    method = params.get('method', 'linear')

    result = interpn(points_list, values, xi_data, method=method)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
