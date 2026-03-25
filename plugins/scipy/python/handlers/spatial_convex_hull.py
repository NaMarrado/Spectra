import numpy as np
from scipy.spatial import ConvexHull


def handle_spatial_convex_hull(params, inputs, request_id):
    data = inputs.get('data', {})
    points = np.array(data.get('value', []))

    hull = ConvexHull(points)

    result = {
        'vertices': hull.vertices.tolist(),
        'simplices': hull.simplices.tolist(),
        'equations': hull.equations.tolist(),
    }

    if points.shape[1] == 2:
        result['area'] = float(hull.volume)
    else:
        result['volume'] = float(hull.volume)

    return {'result': result}
