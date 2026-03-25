import numpy as np
from scipy.ndimage import distance_transform_bf

def handle_ndimage_distance_transform_bf(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    metric = params.get('metric', 'euclidean')

    result = distance_transform_bf(arr, metric=metric)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
