import numpy as np
from scipy.spatial.distance import cdist


def handle_spatial_distance_matrix(params, inputs, request_id):
    x_data = inputs.get('x', {})
    x = np.array(x_data.get('value', []))

    y_data = inputs.get('y', {})
    y = np.array(y_data.get('value', []))

    metric = params.get('metric', 'euclidean')

    distances = cdist(x, y, metric=metric)

    return {
        'result': {
            'value': distances.tolist(),
            'shape': list(distances.shape),
        }
    }
