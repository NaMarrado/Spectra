import numpy as np
from scipy.spatial import HalfspaceIntersection


def handle_spatial_halfspace_intersection(params, inputs, request_id):
    halfspaces_data = inputs.get('halfspaces', {})
    halfspaces = np.array(halfspaces_data.get('value', []))

    interior_point_data = inputs.get('interior_point', {})
    interior_point = np.array(interior_point_data.get('value', []))

    hs = HalfspaceIntersection(halfspaces, interior_point)

    result = {
        'intersections': hs.intersections.tolist(),
        'dual_vertices': hs.dual_vertices.tolist(),
    }

    return {'result': result}
