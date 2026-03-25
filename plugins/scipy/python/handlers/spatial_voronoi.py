import numpy as np
from scipy.spatial import Voronoi


def handle_spatial_voronoi(params, inputs, request_id):
    data = inputs.get('data', {})
    points = np.array(data.get('value', []))

    vor = Voronoi(points)

    result = {
        'vertices': vor.vertices.tolist(),
        'regions': [region for region in vor.regions],
        'point_region': vor.point_region.tolist(),
        'ridge_vertices': vor.ridge_vertices.tolist(),
    }

    return {'result': result}
