import numpy as np
from scipy.ndimage import distance_transform_cdt

def handle_ndimage_distance_transform_cdt(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    metric = params.get('metric', 'chessboard')

    result = distance_transform_cdt(arr, metric=metric)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
