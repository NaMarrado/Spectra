import numpy as np
from scipy.ndimage import grey_dilation

def handle_ndimage_grey_dilation(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    size = int(params.get('size', 3))

    result = grey_dilation(arr, size=size)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
