import numpy as np
from scipy.spatial import Delaunay


def handle_spatial_delaunay(params, inputs, request_id):
    data = inputs.get('data', {})
    points = np.array(data.get('value', []))

    tri = Delaunay(points)

    result = {
        'simplices': tri.simplices.tolist(),
        'neighbors': tri.neighbors.tolist(),
        'convex_hull': tri.convex_hull.tolist(),
    }

    return {'result': result}
