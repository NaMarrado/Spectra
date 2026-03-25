import numpy as np
from scipy.spatial import KDTree


def handle_spatial_kdtree(params, inputs, request_id):
    data = inputs.get('data', {})
    tree_data = np.array(data.get('value', []))
    query_data = inputs.get('query_points', {})
    query_points = np.array(query_data.get('value', []))

    k = int(params.get('k', 1))

    tree = KDTree(tree_data)
    distances, indices = tree.query(query_points, k=k)

    result = {
        'distances': distances.tolist() if distances.ndim > 0 else float(distances),
        'indices': indices.tolist() if indices.ndim > 0 else int(indices),
    }

    return {'result': result}
