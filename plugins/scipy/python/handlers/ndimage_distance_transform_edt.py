import numpy as np
from scipy.ndimage import distance_transform_edt

def handle_ndimage_distance_transform_edt(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    distances, indices = distance_transform_edt(arr, return_distances=True, return_indices=True)

    return {
        'result': {
            'distances': distances.tolist(),
            'indices': indices.tolist(),
            'shape': list(distances.shape)
        }
    }
