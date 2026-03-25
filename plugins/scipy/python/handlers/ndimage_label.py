import numpy as np
from scipy.ndimage import label

def handle_ndimage_label(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []), dtype=bool)

    labeled_array, num_features = label(arr)

    return {
        'result': {
            'labeled_array': labeled_array.tolist(),
            'num_features': int(num_features),
            'shape': list(labeled_array.shape)
        }
    }
