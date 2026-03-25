import numpy as np
from scipy.ndimage import grey_erosion

def handle_ndimage_grey_erosion(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    size = int(params.get('size', 3))

    result = grey_erosion(arr, size=size)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
