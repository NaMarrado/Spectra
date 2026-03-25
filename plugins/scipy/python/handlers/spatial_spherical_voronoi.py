import numpy as np
from scipy.spatial import SphericalVoronoi


def handle_spatial_spherical_voronoi(params, inputs, request_id):
    data = inputs.get('data', {})
    points = np.array(data.get('value', []))

    sv = SphericalVoronoi(points)
    sv.sort_vertices_of_regions()

    result = {
        'vertices': sv.vertices.tolist(),
        'regions': [region for region in sv.regions],
    }

    return {'result': result}
