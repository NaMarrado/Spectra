import numpy as np
from scipy.ndimage import binary_fill_holes

def handle_ndimage_binary_fill_holes(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []), dtype=bool)

    result = binary_fill_holes(arr)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
