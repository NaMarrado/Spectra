import numpy as np
from scipy.ndimage import grey_opening

def handle_ndimage_grey_opening(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    size = int(params.get('size', 3))

    result = grey_opening(arr, size=size)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
