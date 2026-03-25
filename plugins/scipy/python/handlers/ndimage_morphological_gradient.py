import numpy as np
from scipy.ndimage import morphological_gradient

def handle_ndimage_morphological_gradient(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    size = int(params.get('size', 3))

    result = morphological_gradient(arr, size=size)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
