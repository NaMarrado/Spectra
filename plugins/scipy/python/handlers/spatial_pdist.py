import numpy as np
from scipy.spatial.distance import pdist


def handle_spatial_pdist(params, inputs, request_id):
    data_input = inputs.get('data', {})
    data = np.array(data_input.get('value', []))

    metric = params.get('metric', 'euclidean')

    distances = pdist(data, metric=metric)

    return {
        'result': {
            'value': distances.tolist(),
            'shape': list(distances.shape),
        }
    }
