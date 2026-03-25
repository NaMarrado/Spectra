import numpy as np
from scipy.spatial import tsearch


def handle_spatial_tsearch(params, inputs, request_id):
    tri_data = inputs.get('triangulation_simplices', {})
    tri = np.array(tri_data.get('value', []))

    xi_data = inputs.get('points', {})
    xi = np.array(xi_data.get('value', []))

    indices = tsearch(tri, xi)

    return {
        'result': {
            'indices': indices.tolist() if indices.ndim > 0 else int(indices),
        }
    }
