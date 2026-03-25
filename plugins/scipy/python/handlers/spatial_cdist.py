import numpy as np
from scipy.spatial.distance import cdist


def handle_spatial_cdist(params, inputs, request_id):
    xa_data = inputs.get('A', {})
    xa = np.array(xa_data.get('value', []))

    xb_data = inputs.get('B', {})
    xb = np.array(xb_data.get('value', []))

    metric = params.get('metric', 'euclidean')

    distances = cdist(xa, xb, metric=metric)

    return {
        'result': {
            'value': distances.tolist(),
            'shape': list(distances.shape),
        }
    }
